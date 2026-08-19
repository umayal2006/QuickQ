from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_optional_user
from app.db.session import get_db
from app.models import User
from app.schemas import CheckoutRequest, OrderOut, OrderProductOut
from app.services import create_paid_order, get_order

router = APIRouter(prefix="/orders", tags=["orders"])


def _order_out(order) -> OrderOut:
    return OrderOut(
        orderId=order.order_id,
        storeName=order.store_name,
        modeOfPurchase=order.mode_of_purchase,
        products=[
            OrderProductOut(name=item.name, quantity=item.quantity, price=item.price) for item in order.items
        ],
        bagIncluded=order.bag_included,
        totalAmount=order.total_amount,
        paymentStatus=order.payment_status,
        timestamp=order.timestamp.isoformat() if order.timestamp else "",
        itemTotal=order.item_total,
        gstAmount=order.gst_amount,
        handlingFee=order.handling_fee,
        pickingFee=order.picking_fee,
        bagCost=order.bag_cost,
    )


@router.post("", response_model=OrderOut)
def pay_now(
    payload: CheckoutRequest,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
) -> OrderOut:
    order = create_paid_order(db, payload, user.id if user else None)
    return _order_out(order)


@router.get("/{order_id}", response_model=OrderOut)
def read_order(order_id: str, db: Session = Depends(get_db)) -> OrderOut:
    return _order_out(get_order(db, order_id))
