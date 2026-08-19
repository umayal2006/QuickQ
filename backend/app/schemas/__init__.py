from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserPublic(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    full_name: str
    email: str
    phone: str | None
    country_code: str
    role: str


class SignupRequest(BaseModel):
    full_name: str = Field(min_length=1)
    role: str = Field(pattern="^(customer|merchant)$")
    phone: str = Field(min_length=10)
    country_code: str = "+91"
    email: EmailStr
    password: str = Field(min_length=8)
    confirm_password: str


class LoginRequest(BaseModel):
    identifier: str = Field(min_length=1)
    password: str = Field(min_length=1)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserPublic


class StoreOut(BaseModel):
    id: str
    name: str
    locations: list[str]


class CategoryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: str
    icon: str
    color: str


class ProductOut(BaseModel):
    id: str
    name: str
    categoryId: str
    price: float
    size: str
    image: str


class PricingOut(BaseModel):
    bagCost: float
    gstPercentage: float
    handlingFee: float
    platformFee: float


class OrderItemIn(BaseModel):
    productId: str
    quantity: int = Field(ge=1)


class CheckoutRequest(BaseModel):
    storeName: str
    storeLocation: str = ""
    purchaseMode: str = Field(pattern="^(in-store|take-away)$")
    needsBag: bool = False
    items: list[OrderItemIn]


class OrderProductOut(BaseModel):
    name: str
    quantity: int
    price: float


class OrderOut(BaseModel):
    orderId: str
    storeName: str
    modeOfPurchase: str
    products: list[OrderProductOut]
    bagIncluded: bool
    totalAmount: float
    paymentStatus: str
    timestamp: str
    itemTotal: float
    gstAmount: float
    handlingFee: float
    pickingFee: float
    bagCost: float


class HelpDeskTicketOut(BaseModel):
    id: int
    userName: str
    userNumber: str
    review: str


class AdminDashboardOut(BaseModel):
    helpDeskTicketsCount: int
    totalFeeEarned: float
    totalCustomerSubscriptionEarnings: float
    totalMerchantSubscriptionEarnings: float
    pendingVerificationsCount: int
    merchantVerifications: list["MerchantVerificationOut"]


class MerchantVerificationOut(BaseModel):
    id: int
    shopId: str
    shopName: str
    billingCounters: int
    isVerified: bool


class MerchantFeeOverviewOut(BaseModel):
    id: int
    shopId: str
    shopName: str
    transactionsDone: int


class FeeCollectionOut(BaseModel):
    totalEarned: float
    lastUpdated: str
    merchants: list[MerchantFeeOverviewOut]


class MerchantTransactionOut(BaseModel):
    id: int
    transactionId: str
    amountPaid: float
    modeOfPayment: str
    feeCollected: float


class SubscriberOut(BaseModel):
    id: int
    name: str
    transactionId: str
    subscribedDate: str
    expiresOn: str


class SubscriptionsOut(BaseModel):
    customerTotal: float
    merchantTotal: float
    grandTotal: float
    customerSubscriptionFee: float
    merchantSubscriptionFee: float
    customerSubscribers: list[SubscriberOut]
    merchantSubscribers: list[SubscriberOut]


class VerificationDetailItemOut(BaseModel):
    name: str
    icon: str


class MerchantVerificationDetailOut(BaseModel):
    shopId: str
    shopName: str
    ownerName: str
    phoneNumber: str
    address: str
    businessDocuments: list[str]
    bankingDocuments: list[str]
    ifscCode: str
    accountNumber: str
    verificationDetails: list[VerificationDetailItemOut]


class HistoryOut(BaseModel):
    id: int
    date: str
    type: str
    amount: float
    points: float | None = None
    description: str | None = None


class MerchantProfileOut(BaseModel):
    name: str
    email: str
    phone: str
    storeName: str
    storeId: str
    credits: float
    subscriptionPlan: str
    billingCounters: int
    recentHistory: list[HistoryOut]


class SaleOut(BaseModel):
    id: int
    customerName: str
    modeOfPayment: str
    subscription: str
    paid: float
    points: float


class SaleCreate(BaseModel):
    customerName: str = Field(min_length=1)
    modeOfPayment: str
    subscription: str = "None"
    paid: float = Field(gt=0)
    isPremium: bool = True


class InventoryOut(BaseModel):
    id: int
    photo: str
    name: str
    expDate: str
    scaleSize: str
    qty: int
    price: float
    category: str


class InventoryCreate(BaseModel):
    category: str
    photo: str = "/placeholder.svg"
    name: str = Field(min_length=1)
    expDate: str = ""
    scaleSize: str = ""
    qty: int = Field(ge=0)
    price: float = Field(ge=0)


class FeeEntryOut(BaseModel):
    id: int
    modeOfPayment: str
    noOfTransactions: int
    platformFee: float
    totalAmount: float


class FeeEntryCreate(BaseModel):
    modeOfPayment: str
    noOfTransactions: int = Field(ge=0)


class SubscriptionQuoteOut(BaseModel):
    plan: str
    billingCounters: int
    amount: float
    ratePerCounter: float


class OnboardingRequest(BaseModel):
    storeName: str = Field(min_length=1)
    ownerName: str = Field(min_length=1)
    phone: str = Field(min_length=1)
    countryCode: str = "+91"
    address: str = Field(min_length=1)
    ifsc: str = ""
    accountNumber: str = ""
    subscriptionPlan: str = Field(pattern="^(monthly|yearly)$")
    billingCounters: int = Field(ge=1, le=99)
    gstDocument: str | None = None
    fssaiDocument: str | None = None
    tradeDocument: str | None = None
    aadhaarDocument: str | None = None
    panDocument: str | None = None
    passbookDocument: str | None = None
    storefrontPhoto: str | None = None
    insidePhoto: str | None = None
    racksPhoto: str | None = None
    productListDocument: str | None = None


class OnboardingOut(BaseModel):
    id: int
    status: str
    subscriptionAmount: float


AdminDashboardOut.model_rebuild()
