from datetime import datetime

from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.session import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    full_name: Mapped[str] = mapped_column(String(255))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    phone: Mapped[str | None] = mapped_column(String(32), nullable=True)
    country_code: Mapped[str] = mapped_column(String(8), default="+91")
    password_hash: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(32), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())


class Store(Base):
    __tablename__ = "stores"

    id: Mapped[str] = mapped_column(String(32), primary_key=True)
    name: Mapped[str] = mapped_column(String(255))
    locations: Mapped[list["StoreLocation"]] = relationship(back_populates="store", cascade="all, delete-orphan")


class StoreLocation(Base):
    __tablename__ = "store_locations"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    store_id: Mapped[str] = mapped_column(ForeignKey("stores.id"), index=True)
    name: Mapped[str] = mapped_column(String(255))
    store: Mapped[Store] = relationship(back_populates="locations")


class Category(Base):
    __tablename__ = "categories"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    name: Mapped[str] = mapped_column(String(255))
    icon: Mapped[str] = mapped_column(String(32))
    color: Mapped[str] = mapped_column(String(64))
    products: Mapped[list["Product"]] = relationship(back_populates="category")


class Product(Base):
    __tablename__ = "products"

    id: Mapped[str] = mapped_column(String(32), primary_key=True)
    name: Mapped[str] = mapped_column(String(255))
    category_id: Mapped[str] = mapped_column(ForeignKey("categories.id"), index=True)
    price: Mapped[float] = mapped_column(Float)
    size: Mapped[str] = mapped_column(String(64))
    image: Mapped[str] = mapped_column(String(32))
    category: Mapped[Category] = relationship(back_populates="products")


class PricingConfig(Base):
    __tablename__ = "pricing_config"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    bag_cost: Mapped[float] = mapped_column(Float)
    gst_percentage: Mapped[float] = mapped_column(Float)
    handling_fee: Mapped[float] = mapped_column(Float)
    platform_fee: Mapped[float] = mapped_column(Float)


class Order(Base):
    __tablename__ = "orders"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    order_id: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    store_name: Mapped[str] = mapped_column(String(255))
    store_location: Mapped[str] = mapped_column(String(255), default="")
    mode_of_purchase: Mapped[str] = mapped_column(String(32))
    bag_included: Mapped[bool] = mapped_column(Boolean, default=False)
    item_total: Mapped[float] = mapped_column(Float)
    gst_amount: Mapped[float] = mapped_column(Float)
    handling_fee: Mapped[float] = mapped_column(Float)
    picking_fee: Mapped[float] = mapped_column(Float)
    bag_cost: Mapped[float] = mapped_column(Float)
    total_amount: Mapped[float] = mapped_column(Float)
    payment_status: Mapped[str] = mapped_column(String(32), default="PAID")
    timestamp: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    items: Mapped[list["OrderItem"]] = relationship(back_populates="order", cascade="all, delete-orphan")


class OrderItem(Base):
    __tablename__ = "order_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    order_pk: Mapped[int] = mapped_column(ForeignKey("orders.id"), index=True)
    product_id: Mapped[str] = mapped_column(String(32))
    name: Mapped[str] = mapped_column(String(255))
    quantity: Mapped[int] = mapped_column(Integer)
    price: Mapped[float] = mapped_column(Float)
    order: Mapped[Order] = relationship(back_populates="items")


class HelpDeskTicket(Base):
    __tablename__ = "help_desk_tickets"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_name: Mapped[str] = mapped_column(String(255))
    user_number: Mapped[str] = mapped_column(String(64))
    review: Mapped[str] = mapped_column(Text)


class AdminMetric(Base):
    __tablename__ = "admin_metrics"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    total_fee_earned: Mapped[float] = mapped_column(Float)
    fee_collection_total_earned: Mapped[float] = mapped_column(Float)
    fee_collection_last_updated: Mapped[str] = mapped_column(String(64))
    subscription_customer_total: Mapped[float] = mapped_column(Float)
    subscription_merchant_total: Mapped[float] = mapped_column(Float)
    subscription_merchant_dashboard: Mapped[float] = mapped_column(Float)
    customer_subscription_fee: Mapped[float] = mapped_column(Float)
    merchant_subscription_fee: Mapped[float] = mapped_column(Float)


class MerchantShop(Base):
    __tablename__ = "merchant_shops"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    shop_id: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    shop_name: Mapped[str] = mapped_column(String(255))
    transactions_done: Mapped[int] = mapped_column(Integer, default=0)
    billing_counters: Mapped[int] = mapped_column(Integer, default=0)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    owner_name: Mapped[str | None] = mapped_column(String(255), nullable=True)
    phone_number: Mapped[str | None] = mapped_column(String(64), nullable=True)
    address: Mapped[str | None] = mapped_column(Text, nullable=True)
    ifsc_code: Mapped[str | None] = mapped_column(String(32), nullable=True)
    account_number: Mapped[str | None] = mapped_column(String(64), nullable=True)
    transactions: Mapped[list["MerchantFeeTransaction"]] = relationship(back_populates="shop")
    documents: Mapped[list["MerchantDocument"]] = relationship(back_populates="shop", cascade="all, delete-orphan")


class MerchantFeeTransaction(Base):
    __tablename__ = "merchant_fee_transactions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    shop_pk: Mapped[int] = mapped_column(ForeignKey("merchant_shops.id"), index=True)
    transaction_id: Mapped[str] = mapped_column(String(64))
    amount_paid: Mapped[float] = mapped_column(Float)
    mode_of_payment: Mapped[str] = mapped_column(String(32))
    fee_collected: Mapped[float] = mapped_column(Float)
    shop: Mapped[MerchantShop] = relationship(back_populates="transactions")


class MerchantDocument(Base):
    __tablename__ = "merchant_documents"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    shop_pk: Mapped[int] = mapped_column(ForeignKey("merchant_shops.id"), index=True)
    kind: Mapped[str] = mapped_column(String(32))
    name: Mapped[str] = mapped_column(String(255))
    icon: Mapped[str | None] = mapped_column(String(32), nullable=True)
    shop: Mapped[MerchantShop] = relationship(back_populates="documents")


class CustomerSubscriber(Base):
    __tablename__ = "customer_subscribers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    customer_name: Mapped[str] = mapped_column(String(255))
    transaction_id: Mapped[str] = mapped_column(String(64))
    subscribed_date: Mapped[str] = mapped_column(String(32))
    expires_on: Mapped[str] = mapped_column(String(32))


class MerchantSubscriber(Base):
    __tablename__ = "merchant_subscribers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    shop_name: Mapped[str] = mapped_column(String(255))
    transaction_id: Mapped[str] = mapped_column(String(64))
    subscribed_date: Mapped[str] = mapped_column(String(32))
    expires_on: Mapped[str] = mapped_column(String(32))


class MerchantProfile(Base):
    __tablename__ = "merchant_profiles"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), unique=True)
    name: Mapped[str] = mapped_column(String(255))
    email: Mapped[str] = mapped_column(String(255))
    phone: Mapped[str] = mapped_column(String(64))
    store_name: Mapped[str] = mapped_column(String(255))
    store_id: Mapped[str] = mapped_column(String(32))
    credits: Mapped[float] = mapped_column(Float)
    subscription_plan: Mapped[str] = mapped_column(String(32))
    billing_counters: Mapped[int] = mapped_column(Integer)
    is_premium: Mapped[bool] = mapped_column(Boolean, default=True)
    history: Mapped[list["MerchantHistoryEntry"]] = relationship(
        back_populates="profile", cascade="all, delete-orphan"
    )
    sales: Mapped[list["MerchantSale"]] = relationship(back_populates="profile", cascade="all, delete-orphan")
    inventory: Mapped[list["InventoryItem"]] = relationship(back_populates="profile", cascade="all, delete-orphan")
    fees: Mapped[list["MerchantFeeEntry"]] = relationship(back_populates="profile", cascade="all, delete-orphan")


class MerchantHistoryEntry(Base):
    __tablename__ = "merchant_history"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    profile_id: Mapped[int] = mapped_column(ForeignKey("merchant_profiles.id"), index=True)
    date: Mapped[str] = mapped_column(String(32))
    type: Mapped[str] = mapped_column(String(32))
    amount: Mapped[float] = mapped_column(Float)
    points: Mapped[float | None] = mapped_column(Float, nullable=True)
    description: Mapped[str | None] = mapped_column(String(255), nullable=True)
    profile: Mapped[MerchantProfile] = relationship(back_populates="history")


class MerchantSale(Base):
    __tablename__ = "merchant_sales"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    profile_id: Mapped[int] = mapped_column(ForeignKey("merchant_profiles.id"), index=True)
    customer_name: Mapped[str] = mapped_column(String(255))
    mode_of_payment: Mapped[str] = mapped_column(String(32))
    subscription: Mapped[str] = mapped_column(String(32))
    paid: Mapped[float] = mapped_column(Float)
    points: Mapped[float] = mapped_column(Float)
    profile: Mapped[MerchantProfile] = relationship(back_populates="sales")


class InventoryItem(Base):
    __tablename__ = "inventory_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    profile_id: Mapped[int] = mapped_column(ForeignKey("merchant_profiles.id"), index=True)
    category: Mapped[str] = mapped_column(String(64), index=True)
    photo: Mapped[str] = mapped_column(Text)
    name: Mapped[str] = mapped_column(String(255))
    exp_date: Mapped[str] = mapped_column(String(32), default="")
    scale_size: Mapped[str] = mapped_column(String(64), default="")
    qty: Mapped[int] = mapped_column(Integer)
    price: Mapped[float] = mapped_column(Float)
    profile: Mapped[MerchantProfile] = relationship(back_populates="inventory")


class MerchantFeeEntry(Base):
    __tablename__ = "merchant_fee_entries"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    profile_id: Mapped[int] = mapped_column(ForeignKey("merchant_profiles.id"), index=True)
    mode_of_payment: Mapped[str] = mapped_column(String(32))
    no_of_transactions: Mapped[int] = mapped_column(Integer)
    platform_fee: Mapped[float] = mapped_column(Float)
    total_amount: Mapped[float] = mapped_column(Float)
    profile: Mapped[MerchantProfile] = relationship(back_populates="fees")


class MerchantOnboarding(Base):
    __tablename__ = "merchant_onboardings"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    store_name: Mapped[str] = mapped_column(String(255))
    owner_name: Mapped[str] = mapped_column(String(255))
    phone: Mapped[str] = mapped_column(String(64))
    country_code: Mapped[str] = mapped_column(String(8), default="+91")
    address: Mapped[str] = mapped_column(Text)
    ifsc: Mapped[str] = mapped_column(String(32), default="")
    account_number: Mapped[str] = mapped_column(String(64), default="")
    subscription_plan: Mapped[str] = mapped_column(String(32))
    billing_counters: Mapped[int] = mapped_column(Integer)
    subscription_amount: Mapped[float] = mapped_column(Float)
    gst_document: Mapped[str | None] = mapped_column(String(255), nullable=True)
    fssai_document: Mapped[str | None] = mapped_column(String(255), nullable=True)
    trade_document: Mapped[str | None] = mapped_column(String(255), nullable=True)
    aadhaar_document: Mapped[str | None] = mapped_column(String(255), nullable=True)
    pan_document: Mapped[str | None] = mapped_column(String(255), nullable=True)
    passbook_document: Mapped[str | None] = mapped_column(String(255), nullable=True)
    storefront_photo: Mapped[str | None] = mapped_column(String(255), nullable=True)
    inside_photo: Mapped[str | None] = mapped_column(String(255), nullable=True)
    racks_photo: Mapped[str | None] = mapped_column(String(255), nullable=True)
    product_list_document: Mapped[str | None] = mapped_column(String(255), nullable=True)
    status: Mapped[str] = mapped_column(String(32), default="submitted")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
