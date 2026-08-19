from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.deps import get_optional_user
from app.db.session import get_db
from app.models import MerchantProfile, User
from app.schemas import (
    FeeEntryCreate,
    FeeEntryOut,
    HistoryOut,
    InventoryCreate,
    InventoryOut,
    MerchantProfileOut,
    OnboardingOut,
    OnboardingRequest,
    SaleCreate,
    SaleOut,
    SubscriptionQuoteOut,
)
from app.services import (
    add_fee_entry,
    add_inventory,
    add_sale,
    delete_fee_entry,
    delete_inventory,
    delete_sale,
    resolve_merchant_profile,
    submit_onboarding,
    subscription_quote,
)

router = APIRouter(prefix="/merchant", tags=["merchant"])


def _profile(db: Session, user: User | None) -> MerchantProfile:
    return resolve_merchant_profile(db, user)


@router.get("/profile", response_model=MerchantProfileOut)
def profile(db: Session = Depends(get_db), user: User | None = Depends(get_optional_user)) -> MerchantProfileOut:
    merchant = _profile(db, user)
    return MerchantProfileOut(
        name=merchant.name,
        email=merchant.email,
        phone=merchant.phone,
        storeName=merchant.store_name,
        storeId=merchant.store_id,
        credits=merchant.credits,
        subscriptionPlan=merchant.subscription_plan,
        billingCounters=merchant.billing_counters,
        recentHistory=[
            HistoryOut(
                id=row.id,
                date=row.date,
                type=row.type,
                amount=row.amount,
                points=row.points,
                description=row.description,
            )
            for row in merchant.history
        ],
    )


@router.get("/sales", response_model=list[SaleOut])
def list_sales(db: Session = Depends(get_db), user: User | None = Depends(get_optional_user)) -> list[SaleOut]:
    merchant = _profile(db, user)
    return [
        SaleOut(
            id=sale.id,
            customerName=sale.customer_name,
            modeOfPayment=sale.mode_of_payment,
            subscription=sale.subscription,
            paid=sale.paid,
            points=sale.points,
        )
        for sale in merchant.sales
    ]


@router.post("/sales", response_model=SaleOut)
def create_sale(
    payload: SaleCreate,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> SaleOut:
    sale = add_sale(db, _profile(db, user), payload)
    return SaleOut(
        id=sale.id,
        customerName=sale.customer_name,
        modeOfPayment=sale.mode_of_payment,
        subscription=sale.subscription,
        paid=sale.paid,
        points=sale.points,
    )


@router.delete("/sales/{sale_id}")
def remove_sale(
    sale_id: int,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> dict:
    delete_sale(db, _profile(db, user), sale_id)
    return {"ok": True}


@router.get("/inventory", response_model=list[InventoryOut])
def list_inventory(
    category: str | None = Query(default=None),
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> list[InventoryOut]:
    merchant = _profile(db, user)
    items = merchant.inventory
    if category:
        items = [item for item in items if item.category == category]
    return [
        InventoryOut(
            id=item.id,
            photo=item.photo,
            name=item.name,
            expDate=item.exp_date,
            scaleSize=item.scale_size,
            qty=item.qty,
            price=item.price,
            category=item.category,
        )
        for item in items
    ]


@router.post("/inventory", response_model=InventoryOut)
def create_inventory(
    payload: InventoryCreate,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> InventoryOut:
    item = add_inventory(db, _profile(db, user), payload)
    return InventoryOut(
        id=item.id,
        photo=item.photo,
        name=item.name,
        expDate=item.exp_date,
        scaleSize=item.scale_size,
        qty=item.qty,
        price=item.price,
        category=item.category,
    )


@router.delete("/inventory/{item_id}")
def remove_inventory(
    item_id: int,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> dict:
    delete_inventory(db, _profile(db, user), item_id)
    return {"ok": True}


@router.get("/fees", response_model=list[FeeEntryOut])
def list_fees(db: Session = Depends(get_db), user: User | None = Depends(get_optional_user)) -> list[FeeEntryOut]:
    merchant = _profile(db, user)
    return [
        FeeEntryOut(
            id=entry.id,
            modeOfPayment=entry.mode_of_payment,
            noOfTransactions=entry.no_of_transactions,
            platformFee=entry.platform_fee,
            totalAmount=entry.total_amount,
        )
        for entry in merchant.fees
    ]


@router.post("/fees", response_model=FeeEntryOut)
def create_fee(
    payload: FeeEntryCreate,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> FeeEntryOut:
    entry = add_fee_entry(db, _profile(db, user), payload)
    return FeeEntryOut(
        id=entry.id,
        modeOfPayment=entry.mode_of_payment,
        noOfTransactions=entry.no_of_transactions,
        platformFee=entry.platform_fee,
        totalAmount=entry.total_amount,
    )


@router.delete("/fees/{entry_id}")
def remove_fee(
    entry_id: int,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> dict:
    delete_fee_entry(db, _profile(db, user), entry_id)
    return {"ok": True}


@router.get("/subscription-quote", response_model=SubscriptionQuoteOut)
def quote(
    plan: str,
    counters: int,
    source: str = "hub",
) -> SubscriptionQuoteOut:
    data = subscription_quote(plan, counters, source=source)
    return SubscriptionQuoteOut(**data)


@router.post("/onboarding", response_model=OnboardingOut)
def onboarding(
    payload: OnboardingRequest,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> OnboardingOut:
    record = submit_onboarding(db, user.id if user else None, payload)
    return OnboardingOut(id=record.id, status=record.status, subscriptionAmount=record.subscription_amount)
