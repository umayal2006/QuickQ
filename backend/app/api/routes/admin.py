from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_optional_user
from app.db.session import get_db
from app.models import User
from app.schemas import (
    AdminDashboardOut,
    FeeCollectionOut,
    HelpDeskTicketOut,
    MerchantFeeOverviewOut,
    MerchantTransactionOut,
    MerchantVerificationDetailOut,
    MerchantVerificationOut,
    SubscriberOut,
    SubscriptionsOut,
    VerificationDetailItemOut,
)
from app.services import (
    admin_dashboard,
    fee_collection,
    list_tickets,
    list_verifications,
    mark_verified,
    shop_transactions,
    subscriptions,
    verification_detail,
)

router = APIRouter(prefix="/admin", tags=["admin"])


def require_admin(user: User | None = Depends(get_optional_user)) -> User | None:
    if user is not None and user.role != "admin":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized")
    return user


def _shop_out(shop) -> MerchantVerificationOut:
    return MerchantVerificationOut(
        id=shop.id,
        shopId=shop.shop_id,
        shopName=shop.shop_name,
        billingCounters=shop.billing_counters,
        isVerified=shop.is_verified,
    )


@router.get("/dashboard", response_model=AdminDashboardOut)
def dashboard(db: Session = Depends(get_db), _: User | None = Depends(require_admin)) -> AdminDashboardOut:
    data = admin_dashboard(db)
    return AdminDashboardOut(
        helpDeskTicketsCount=data["helpDeskTicketsCount"],
        totalFeeEarned=data["totalFeeEarned"],
        totalCustomerSubscriptionEarnings=data["totalCustomerSubscriptionEarnings"],
        totalMerchantSubscriptionEarnings=data["totalMerchantSubscriptionEarnings"],
        pendingVerificationsCount=data["pendingVerificationsCount"],
        merchantVerifications=[_shop_out(shop) for shop in data["merchantVerifications"]],
    )


@router.get("/help-desk/tickets", response_model=list[HelpDeskTicketOut])
def help_desk(db: Session = Depends(get_db), _: User | None = Depends(require_admin)) -> list[HelpDeskTicketOut]:
    return [
        HelpDeskTicketOut(id=ticket.id, userName=ticket.user_name, userNumber=ticket.user_number, review=ticket.review)
        for ticket in list_tickets(db)
    ]


@router.get("/fee-collection", response_model=FeeCollectionOut)
def get_fee_collection(db: Session = Depends(get_db), _: User | None = Depends(require_admin)) -> FeeCollectionOut:
    data = fee_collection(db)
    return FeeCollectionOut(
        totalEarned=data["totalEarned"],
        lastUpdated=data["lastUpdated"],
        merchants=[
            MerchantFeeOverviewOut(
                id=shop.id,
                shopId=shop.shop_id,
                shopName=shop.shop_name,
                transactionsDone=shop.transactions_done,
            )
            for shop in data["merchants"]
        ],
    )


@router.get("/fee-collection/{shop_id}/transactions", response_model=list[MerchantTransactionOut])
def get_shop_transactions(
    shop_id: str,
    db: Session = Depends(get_db),
    _: User | None = Depends(require_admin),
) -> list[MerchantTransactionOut]:
    return [
        MerchantTransactionOut(
            id=txn.id,
            transactionId=txn.transaction_id,
            amountPaid=txn.amount_paid,
            modeOfPayment=txn.mode_of_payment,
            feeCollected=txn.fee_collected,
        )
        for txn in shop_transactions(db, shop_id)
    ]


@router.get("/subscriptions", response_model=SubscriptionsOut)
def get_subscriptions(db: Session = Depends(get_db), _: User | None = Depends(require_admin)) -> SubscriptionsOut:
    data = subscriptions(db)
    return SubscriptionsOut(
        customerTotal=data["customerTotal"],
        merchantTotal=data["merchantTotal"],
        grandTotal=data["grandTotal"],
        customerSubscriptionFee=data["customerSubscriptionFee"],
        merchantSubscriptionFee=data["merchantSubscriptionFee"],
        customerSubscribers=[
            SubscriberOut(
                id=row.id,
                name=row.customer_name,
                transactionId=row.transaction_id,
                subscribedDate=row.subscribed_date,
                expiresOn=row.expires_on,
            )
            for row in data["customerSubscribers"]
        ],
        merchantSubscribers=[
            SubscriberOut(
                id=row.id,
                name=row.shop_name,
                transactionId=row.transaction_id,
                subscribedDate=row.subscribed_date,
                expiresOn=row.expires_on,
            )
            for row in data["merchantSubscribers"]
        ],
    )


@router.get("/verifications", response_model=list[MerchantVerificationOut])
def get_verifications(
    db: Session = Depends(get_db), _: User | None = Depends(require_admin)
) -> list[MerchantVerificationOut]:
    return [_shop_out(shop) for shop in list_verifications(db)]


@router.get("/verifications/{shop_id}", response_model=MerchantVerificationDetailOut)
def get_verification_detail(
    shop_id: str,
    db: Session = Depends(get_db),
    _: User | None = Depends(require_admin),
) -> MerchantVerificationDetailOut:
    shop = verification_detail(db, shop_id)
    return MerchantVerificationDetailOut(
        shopId=shop.shop_id,
        shopName=shop.shop_name,
        ownerName=shop.owner_name or "",
        phoneNumber=shop.phone_number or "",
        address=shop.address or "",
        businessDocuments=[doc.name for doc in shop.documents if doc.kind == "business"],
        bankingDocuments=[doc.name for doc in shop.documents if doc.kind == "banking"],
        ifscCode=shop.ifsc_code or "",
        accountNumber=shop.account_number or "",
        verificationDetails=[
            VerificationDetailItemOut(name=doc.name, icon=doc.icon or "file")
            for doc in shop.documents
            if doc.kind == "verification"
        ],
    )


@router.post("/verifications/{shop_id}/verify", response_model=MerchantVerificationOut)
def verify_shop(
    shop_id: str,
    db: Session = Depends(get_db),
    _: User | None = Depends(require_admin),
) -> MerchantVerificationOut:
    return _shop_out(mark_verified(db, shop_id))
