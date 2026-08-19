import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.config import get_settings
from app.db.seed import seed_database
from app.db.session import Base, get_db
from app.main import create_app
from app.services import calculate_order_totals, calculate_platform_fee, calculate_sale_points, subscription_quote
from app.models import PricingConfig


@pytest.fixture
def client(monkeypatch):
    get_settings.cache_clear()
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    TestingSession = sessionmaker(bind=engine, autoflush=False, autocommit=False)
    Base.metadata.create_all(bind=engine)
    db = TestingSession()
    seed_database(db)
    db.close()

    def override_get_db():
        session = TestingSession()
        try:
            yield session
        finally:
            session.close()

    app = create_app()
    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client


def auth_header(client: TestClient, email: str) -> dict:
    password = get_settings().demo_password
    response = client.post("/api/auth/login", json={"identifier": email, "password": password})
    assert response.status_code == 200, response.text
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_health(client: TestClient):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_login_and_me(client: TestClient):
    headers = auth_header(client, "admin@quickq.com")
    me = client.get("/api/auth/me", headers=headers)
    assert me.status_code == 200
    assert me.json()["role"] == "admin"


def test_login_rejects_bad_password(client: TestClient):
    response = client.post("/api/auth/login", json={"identifier": "admin@quickq.com", "password": "wrong"})
    assert response.status_code == 401


def test_signup_customer(client: TestClient):
    response = client.post(
        "/api/auth/signup",
        json={
            "full_name": "Test User",
            "role": "customer",
            "phone": "9999999999",
            "country_code": "+91",
            "email": "new.customer@example.com",
            "password": "Password1",
            "confirm_password": "Password1",
        },
    )
    assert response.status_code == 200
    assert response.json()["user"]["role"] == "customer"


def test_catalog(client: TestClient):
    stores = client.get("/api/stores")
    assert stores.status_code == 200
    assert stores.json()[0]["name"] == "Dmart"
    assert "Velacherry" in stores.json()[0]["locations"]

    categories = client.get("/api/categories")
    assert len(categories.json()) == 6

    products = client.get("/api/products", params={"category_id": "grocery"})
    assert any(item["id"] == "g1" for item in products.json())


def test_checkout_totals_match_existing_rules(client: TestClient):
    response = client.post(
        "/api/orders",
        json={
            "storeName": "Dmart",
            "storeLocation": "Tambaram",
            "purchaseMode": "take-away",
            "needsBag": True,
            "items": [{"productId": "g1", "quantity": 2}],
        },
    )
    assert response.status_code == 200, response.text
    body = response.json()
    # 2 * 45 = 90; GST 5% rounded = 5; handling 5; platform 2; bag 5; total 107
    assert body["itemTotal"] == 90
    assert body["gstAmount"] == 5
    assert body["handlingFee"] == 5
    assert body["pickingFee"] == 2
    assert body["bagCost"] == 5
    assert body["totalAmount"] == 107
    assert body["paymentStatus"] == "PAID"
    assert body["modeOfPurchase"] == "Take Away"


def test_in_store_has_no_platform_fee(client: TestClient):
    response = client.post(
        "/api/orders",
        json={
            "storeName": "Dmart",
            "storeLocation": "Tambaram",
            "purchaseMode": "in-store",
            "needsBag": False,
            "items": [{"productId": "g1", "quantity": 1}],
        },
    )
    assert response.json()["pickingFee"] == 0


def test_admin_forbidden_for_customer(client: TestClient):
    headers = auth_header(client, "customer@quickq.com")
    response = client.get("/api/admin/dashboard", headers=headers)
    assert response.status_code == 403


def test_admin_dashboard(client: TestClient):
    headers = auth_header(client, "admin@quickq.com")
    response = client.get("/api/admin/dashboard", headers=headers)
    assert response.status_code == 200
    body = response.json()
    assert body["helpDeskTicketsCount"] == 8
    assert body["totalFeeEarned"] == 2847
    assert body["pendingVerificationsCount"] == 3


def test_mark_verified(client: TestClient):
    headers = auth_header(client, "admin@quickq.com")
    response = client.post("/api/admin/verifications/SHP002/verify", headers=headers)
    assert response.status_code == 200
    assert response.json()["isVerified"] is True


def test_merchant_forbidden_for_customer(client: TestClient):
    headers = auth_header(client, "customer@quickq.com")
    response = client.get("/api/merchant/profile", headers=headers)
    assert response.status_code == 403


def test_merchant_sales_points(client: TestClient):
    headers = auth_header(client, "merchant@quickq.com")
    created = client.post(
        "/api/merchant/sales",
        headers=headers,
        json={
            "customerName": "New Buyer",
            "modeOfPayment": "UPI",
            "subscription": "None",
            "paid": 100,
            "isPremium": True,
        },
    )
    assert created.status_code == 200
    assert created.json()["points"] == 150


def test_fee_rate_logic():
    assert calculate_platform_fee("Card", 45) == 112.5
    assert calculate_platform_fee("Cash", 80) == 0
    assert calculate_sale_points(2500, True) == 3750
    assert calculate_sale_points(1800, False) == 1800
    assert subscription_quote("monthly", 3, "hub")["amount"] == 300
    assert subscription_quote("yearly", 5, "hub")["amount"] == 5400
    assert subscription_quote("yearly", 3, "onboarding")["amount"] == 3000


def test_order_total_helper():
    pricing = PricingConfig(bag_cost=5, gst_percentage=5, handling_fee=5, platform_fee=2)
    totals = calculate_order_totals(100, "take-away", True, True, pricing)
    assert totals["gst_amount"] == 5
    assert totals["total_amount"] == 117


def test_onboarding(client: TestClient):
    response = client.post(
        "/api/merchant/onboarding",
        json={
            "storeName": "Test Store",
            "ownerName": "Owner",
            "phone": "9999999999",
            "address": "1 Street",
            "ifsc": "HDFC0001",
            "accountNumber": "123",
            "subscriptionPlan": "monthly",
            "billingCounters": 3,
        },
    )
    assert response.status_code == 200
    assert response.json()["status"] == "submitted"
    assert response.json()["subscriptionAmount"] == 300
