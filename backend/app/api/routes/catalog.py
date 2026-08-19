from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas import CategoryOut, PricingOut, ProductOut, StoreOut
from app.services import get_pricing, list_categories, list_products, list_stores

router = APIRouter(tags=["catalog"])


@router.get("/stores", response_model=list[StoreOut])
def get_stores(db: Session = Depends(get_db)) -> list[StoreOut]:
    stores = list_stores(db)
    return [StoreOut(id=store.id, name=store.name, locations=[loc.name for loc in store.locations]) for store in stores]


@router.get("/categories", response_model=list[CategoryOut])
def get_categories(db: Session = Depends(get_db)) -> list[CategoryOut]:
    return [CategoryOut.model_validate(category) for category in list_categories(db)]


@router.get("/products", response_model=list[ProductOut])
def get_products(category_id: str | None = Query(default=None), db: Session = Depends(get_db)) -> list[ProductOut]:
    products = list_products(db, category_id)
    return [
        ProductOut(
            id=product.id,
            name=product.name,
            categoryId=product.category_id,
            price=product.price,
            size=product.size,
            image=product.image,
        )
        for product in products
    ]


@router.get("/pricing", response_model=PricingOut)
def pricing(db: Session = Depends(get_db)) -> PricingOut:
    config = get_pricing(db)
    return PricingOut(
        bagCost=config.bag_cost,
        gstPercentage=config.gst_percentage,
        handlingFee=config.handling_fee,
        platformFee=config.platform_fee,
    )
