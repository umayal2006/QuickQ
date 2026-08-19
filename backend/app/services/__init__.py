import logging
import math
import random

from fastapi import HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.core.security import create_access_token, hash_password, verify_password
from app.models import (
    AdminMetric,
    Category,
    CustomerSubscriber,
    HelpDeskTicket,
    InventoryItem,
    MerchantFeeEntry,
    MerchantFeeTransaction,
    MerchantOnboarding,
    MerchantProfile,
    MerchantSale,
    MerchantShop,
    MerchantSubscriber,
    Order,
    OrderItem,
    PricingConfig,
    Product,
    Store,
    User,
)
from app.schemas import (
    CheckoutRequest,
    FeeEntryCreate,
    InventoryCreate,
    LoginRequest,
    OnboardingRequest,
    SaleCreate,
    SignupRequest,
)

logger = logging.getLogger(__name__)

PLATFORM_FEE_RATES = {
    "Cash": 0,
    "Card": 2.5,
    "UPI": 0.5,
    "Net Banking": 1.5,
}

MONTHLY_RATE_PER_COUNTER = 100
YEARLY_RATE_PER_COUNTER_ONBOARDING = 1000
YEARLY_RATE_PER_COUNTER_HUB = 90


def get_user_by_email(db: Session, email: str) -> User | None:
    return db.query(User).filter(func.lower(User.email) == email.lower()).first()


def signup(db: Session, payload: SignupRequest) -> tuple[str, User]:
    if payload.password != payload.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")
    if get_user_by_email(db, payload.email):
        raise HTTPException(status_code=400, detail="An account with this email already exists")
    user = User(
        full_name=payload.full_name,
        email=str(payload.email).lower(),
        phone=payload.phone,
        country_code=payload.country_code,
        password_hash=hash_password(payload.password),
        role=payload.role,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    token = create_access_token(str(user.id), user.role)
    return token, user


def login(db: Session, payload: LoginRequest) -> tuple[str, User]:
    identifier = payload.identifier.strip()
    normalized = identifier.replace(" ", "")
    user = db.query(User).filter(func.lower(User.email) == identifier.lower()).first()
    if user is None:
        for candidate in db.query(User).all():
            phone = (candidate.phone or "").replace(" ", "")
            full = f"{candidate.country_code}{phone}"
            if identifier == candidate.phone or normalized in {phone, full}:
                user = candidate
                break
    if user is None or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid phone/email or password")
    token = create_access_token(str(user.id), user.role)
    return token, user


def list_stores(db: Session) -> list[Store]:
    return db.query(Store).order_by(Store.id).all()


def list_categories(db: Session) -> list[Category]:
    return db.query(Category).all()


def list_products(db: Session, category_id: str | None = None) -> list[Product]:
    query = db.query(Product)
    if category_id:
        query = query.filter(Product.category_id == category_id)
    return query.all()


def get_pricing(db: Session) -> PricingConfig:
    config = db.query(PricingConfig).first()
    if config is None:
        raise HTTPException(status_code=500, detail="Pricing is not configured")
    return config


def calculate_order_totals(
    item_total: float,
    purchase_mode: str,
    needs_bag: bool,
    has_items: bool,
    pricing: PricingConfig,
) -> dict[str, float]:
    gst_amount = math.floor(item_total * (pricing.gst_percentage / 100) + 0.5)
    handling_fee = pricing.handling_fee if has_items else 0
    picking_fee = pricing.platform_fee if has_items and purchase_mode != "in-store" else 0
    bag_cost = pricing.bag_cost if needs_bag else 0
    total_amount = item_total + gst_amount + handling_fee + picking_fee + bag_cost
    return {
        "item_total": item_total,
        "gst_amount": gst_amount,
        "handling_fee": handling_fee,
        "picking_fee": picking_fee,
        "bag_cost": bag_cost,
        "total_amount": total_amount,
    }


def _next_order_id(db: Session) -> str:
    for _ in range(20):
        candidate = f"QQ{random.randint(1000, 9999)}"
        if db.query(Order).filter(Order.order_id == candidate).first() is None:
            return candidate
    raise HTTPException(status_code=500, detail="Could not generate an order id")


def create_paid_order(db: Session, payload: CheckoutRequest, user_id: int | None) -> Order:
    if not payload.items:
        raise HTTPException(status_code=400, detail="Cart is empty")
    pricing = get_pricing(db)
    line_items: list[tuple[Product, int]] = []
    item_total = 0.0
    for item in payload.items:
        product = db.query(Product).filter(Product.id == item.productId).first()
        if product is None:
            raise HTTPException(status_code=400, detail=f"Unknown product: {item.productId}")
        line_items.append((product, item.quantity))
        item_total += product.price * item.quantity

    totals = calculate_order_totals(
        item_total=item_total,
        purchase_mode=payload.purchaseMode,
        needs_bag=payload.needsBag,
        has_items=True,
        pricing=pricing,
    )
    mode_label = "In-store" if payload.purchaseMode == "in-store" else "Take Away"
    order = Order(
        order_id=_next_order_id(db),
        user_id=user_id,
        store_name=payload.storeName,
        store_location=payload.storeLocation,
        mode_of_purchase=mode_label,
        bag_included=payload.needsBag,
        item_total=totals["item_total"],
        gst_amount=totals["gst_amount"],
        handling_fee=totals["handling_fee"],
        picking_fee=totals["picking_fee"],
        bag_cost=totals["bag_cost"],
        total_amount=totals["total_amount"],
        payment_status="PAID",
    )
    db.add(order)
    db.flush()
    for product, quantity in line_items:
        db.add(
            OrderItem(
                order_pk=order.id,
                product_id=product.id,
                name=product.name,
                quantity=quantity,
                price=product.price,
            )
        )
    db.commit()
    db.refresh(order)
    logger.info("Created paid order %s total=%s", order.order_id, order.total_amount)
    return order


def get_order(db: Session, order_id: str) -> Order:
    order = db.query(Order).filter(Order.order_id == order_id).first()
    if order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    return order


def admin_dashboard(db: Session) -> dict:
    metrics = db.query(AdminMetric).first()
    tickets_count = db.query(HelpDeskTicket).count()
    shops = db.query(MerchantShop).order_by(MerchantShop.id).all()
    pending = sum(1 for shop in shops if not shop.is_verified)
    return {
        "helpDeskTicketsCount": tickets_count,
        "totalFeeEarned": metrics.total_fee_earned if metrics else 0,
        "totalCustomerSubscriptionEarnings": metrics.subscription_customer_total if metrics else 0,
        "totalMerchantSubscriptionEarnings": metrics.subscription_merchant_dashboard if metrics else 0,
        "pendingVerificationsCount": pending,
        "merchantVerifications": shops,
    }


def list_tickets(db: Session) -> list[HelpDeskTicket]:
    return db.query(HelpDeskTicket).order_by(HelpDeskTicket.id).all()


def fee_collection(db: Session) -> dict:
    metrics = db.query(AdminMetric).first()
    shops = db.query(MerchantShop).filter(MerchantShop.transactions_done > 0).order_by(MerchantShop.id).all()
    return {
        "totalEarned": metrics.fee_collection_total_earned if metrics else 0,
        "lastUpdated": metrics.fee_collection_last_updated if metrics else "",
        "merchants": shops,
    }


def shop_transactions(db: Session, shop_id: str) -> list[MerchantFeeTransaction]:
    shop = db.query(MerchantShop).filter(MerchantShop.shop_id == shop_id).first()
    if shop is None:
        raise HTTPException(status_code=404, detail="Shop not found")
    return shop.transactions


def subscriptions(db: Session) -> dict:
    metrics = db.query(AdminMetric).first()
    customers = db.query(CustomerSubscriber).order_by(CustomerSubscriber.id).all()
    merchants = db.query(MerchantSubscriber).order_by(MerchantSubscriber.id).all()
    customer_total = metrics.subscription_customer_total if metrics else 0
    merchant_total = metrics.subscription_merchant_total if metrics else 0
    return {
        "customerTotal": customer_total,
        "merchantTotal": merchant_total,
        "grandTotal": customer_total + merchant_total,
        "customerSubscriptionFee": metrics.customer_subscription_fee if metrics else 299,
        "merchantSubscriptionFee": metrics.merchant_subscription_fee if metrics else 999,
        "customerSubscribers": customers,
        "merchantSubscribers": merchants,
    }


def list_verifications(db: Session) -> list[MerchantShop]:
    return db.query(MerchantShop).order_by(MerchantShop.id).all()


def verification_detail(db: Session, shop_id: str) -> MerchantShop:
    shop = db.query(MerchantShop).filter(MerchantShop.shop_id == shop_id).first()
    if shop is None:
        raise HTTPException(status_code=404, detail="Shop not found")
    return shop


def mark_verified(db: Session, shop_id: str) -> MerchantShop:
    shop = verification_detail(db, shop_id)
    shop.is_verified = True
    db.commit()
    db.refresh(shop)
    return shop


def resolve_merchant_profile(db: Session, user: User | None) -> MerchantProfile:
    if user is not None:
        if user.role != "merchant":
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
        return get_or_create_merchant_profile(db, user)
    demo = db.query(User).filter(User.email == "merchant@quickq.com").first()
    if demo is None:
        raise HTTPException(status_code=404, detail="Merchant profile not found")
    return get_or_create_merchant_profile(db, demo)


def get_or_create_merchant_profile(db: Session, user: User) -> MerchantProfile:
    profile = db.query(MerchantProfile).filter(MerchantProfile.user_id == user.id).first()
    if profile:
        return profile
    profile = MerchantProfile(
        user_id=user.id,
        name=user.full_name,
        email=user.email,
        phone=f"{user.country_code} {user.phone}" if user.phone else "",
        store_name="New Store",
        store_id="PENDING",
        credits=0,
        subscription_plan="Monthly",
        billing_counters=1,
        is_premium=False,
    )
    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile


def calculate_sale_points(paid: float, is_premium: bool) -> float:
    return paid * 1.5 if is_premium else paid * 1


def add_sale(db: Session, profile: MerchantProfile, payload: SaleCreate) -> MerchantSale:
    sale = MerchantSale(
        profile_id=profile.id,
        customer_name=payload.customerName,
        mode_of_payment=payload.modeOfPayment,
        subscription=payload.subscription or "None",
        paid=payload.paid,
        points=calculate_sale_points(payload.paid, payload.isPremium),
    )
    db.add(sale)
    db.commit()
    db.refresh(sale)
    return sale


def delete_sale(db: Session, profile: MerchantProfile, sale_id: int) -> None:
    sale = (
        db.query(MerchantSale)
        .filter(MerchantSale.id == sale_id, MerchantSale.profile_id == profile.id)
        .first()
    )
    if sale is None:
        raise HTTPException(status_code=404, detail="Transaction not found")
    db.delete(sale)
    db.commit()


def add_inventory(db: Session, profile: MerchantProfile, payload: InventoryCreate) -> InventoryItem:
    item = InventoryItem(
        profile_id=profile.id,
        category=payload.category,
        photo=payload.photo or "/placeholder.svg",
        name=payload.name,
        exp_date=payload.expDate,
        scale_size=payload.scaleSize,
        qty=payload.qty,
        price=payload.price,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def delete_inventory(db: Session, profile: MerchantProfile, item_id: int) -> None:
    item = (
        db.query(InventoryItem)
        .filter(InventoryItem.id == item_id, InventoryItem.profile_id == profile.id)
        .first()
    )
    if item is None:
        raise HTTPException(status_code=404, detail="Product not found")
    db.delete(item)
    db.commit()


def calculate_platform_fee(mode: str, transactions: int) -> float:
    rate = PLATFORM_FEE_RATES.get(mode)
    if rate is None:
        raise HTTPException(status_code=400, detail="Unsupported payment mode")
    return rate * transactions


def add_fee_entry(db: Session, profile: MerchantProfile, payload: FeeEntryCreate) -> MerchantFeeEntry:
    platform_fee = calculate_platform_fee(payload.modeOfPayment, payload.noOfTransactions)
    entry = MerchantFeeEntry(
        profile_id=profile.id,
        mode_of_payment=payload.modeOfPayment,
        no_of_transactions=payload.noOfTransactions,
        platform_fee=platform_fee,
        total_amount=platform_fee,
    )
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return entry


def delete_fee_entry(db: Session, profile: MerchantProfile, entry_id: int) -> None:
    entry = (
        db.query(MerchantFeeEntry)
        .filter(MerchantFeeEntry.id == entry_id, MerchantFeeEntry.profile_id == profile.id)
        .first()
    )
    if entry is None:
        raise HTTPException(status_code=404, detail="Fee entry not found")
    db.delete(entry)
    db.commit()


def subscription_quote(plan: str, counters: int, source: str = "hub") -> dict:
    if counters < 1:
        raise HTTPException(status_code=400, detail="Billing counters must be at least 1")
    if plan == "monthly":
        rate = MONTHLY_RATE_PER_COUNTER
        amount = counters * rate
    elif plan == "yearly":
        if source == "onboarding":
            rate = YEARLY_RATE_PER_COUNTER_ONBOARDING
            amount = counters * rate
        else:
            rate = YEARLY_RATE_PER_COUNTER_HUB
            amount = counters * rate * 12
    else:
        raise HTTPException(status_code=400, detail="Plan must be monthly or yearly")
    return {"plan": plan, "billingCounters": counters, "amount": amount, "ratePerCounter": rate}


def submit_onboarding(db: Session, user_id: int | None, payload: OnboardingRequest) -> MerchantOnboarding:
    quote = subscription_quote(payload.subscriptionPlan, payload.billingCounters, source="onboarding")
    record = MerchantOnboarding(
        user_id=user_id,
        store_name=payload.storeName,
        owner_name=payload.ownerName,
        phone=payload.phone,
        country_code=payload.countryCode,
        address=payload.address,
        ifsc=payload.ifsc,
        account_number=payload.accountNumber,
        subscription_plan=payload.subscriptionPlan,
        billing_counters=payload.billingCounters,
        subscription_amount=quote["amount"],
        gst_document=payload.gstDocument,
        fssai_document=payload.fssaiDocument,
        trade_document=payload.tradeDocument,
        aadhaar_document=payload.aadhaarDocument,
        pan_document=payload.panDocument,
        passbook_document=payload.passbookDocument,
        storefront_photo=payload.storefrontPhoto,
        inside_photo=payload.insidePhoto,
        racks_photo=payload.racksPhoto,
        product_list_document=payload.productListDocument,
        status="submitted",
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record
