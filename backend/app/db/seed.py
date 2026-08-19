from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import hash_password
from app.models import (
    AdminMetric,
    Category,
    CustomerSubscriber,
    HelpDeskTicket,
    InventoryItem,
    MerchantDocument,
    MerchantFeeEntry,
    MerchantFeeTransaction,
    MerchantHistoryEntry,
    MerchantProfile,
    MerchantSale,
    MerchantShop,
    MerchantSubscriber,
    PricingConfig,
    Product,
    Store,
    StoreLocation,
    User,
)

STORES = [
    ("1", "Dmart", ["Velacherry", "Tambaram", "Medavakkam", "TNagar"]),
    ("2", "FreshToday", ["Anna Nagar", "Sembakkam", "Chrompet"]),
    ("3", "Reliance", ["Pallavaram", "Kotturpuram", "Mudichur"]),
    ("4", "Nilgiris", ["Shollinganallur", "Egmore", "Vadapalani"]),
    ("5", "BigBasket", ["Camp Road", "Alandhur", "Trisulam"]),
]

CATEGORIES = [
    ("grocery", "Grocery & Kitchen", "🥬", "grocery"),
    ("snacks", "Snacks & Drinks", "🍿", "snacks"),
    ("sports", "Sports & Fitness", "⚽", "sports"),
    ("beauty", "Beauty & Wellness", "💄", "beauty"),
    ("household", "Household & Lifestyle", "🏠", "household"),
    ("pets", "Pets", "🐾", "pets"),
]

PRODUCTS = [
    ("g1", "Organic Bananas", "grocery", 45, "1 kg", "🍌"),
    ("g2", "Fresh Tomatoes", "grocery", 35, "500g", "🍅"),
    ("g3", "Whole Wheat Bread", "grocery", 55, "400g", "🍞"),
    ("g4", "Farm Fresh Eggs", "grocery", 85, "12 pcs", "🥚"),
    ("g5", "Organic Milk", "grocery", 65, "1L", "🥛"),
    ("g6", "Brown Rice", "grocery", 120, "1 kg", "🍚"),
    ("g7", "Olive Oil", "grocery", 450, "500ml", "🫒"),
    ("g8", "Fresh Spinach", "grocery", 30, "250g", "🥬"),
    ("s1", "Potato Chips", "snacks", 40, "150g", "🍟"),
    ("s2", "Cola", "snacks", 45, "500ml", "🥤"),
    ("s3", "Dark Chocolate", "snacks", 120, "100g", "🍫"),
    ("s4", "Mixed Nuts", "snacks", 180, "200g", "🥜"),
    ("s5", "Orange Juice", "snacks", 85, "1L", "🧃"),
    ("s6", "Popcorn", "snacks", 60, "100g", "🍿"),
    ("sp1", "Protein Bar", "sports", 150, "60g", "💪"),
    ("sp2", "Sports Drink", "sports", 55, "500ml", "🥤"),
    ("sp3", "Yoga Mat", "sports", 899, "6mm", "🧘"),
    ("sp4", "Resistance Band", "sports", 299, "Set of 3", "🏋️"),
    ("b1", "Face Wash", "beauty", 199, "100ml", "🧴"),
    ("b2", "Moisturizer", "beauty", 350, "50ml", "✨"),
    ("b3", "Lip Balm", "beauty", 120, "4.5g", "💋"),
    ("b4", "Sunscreen SPF50", "beauty", 450, "50ml", "☀️"),
    ("h1", "Dish Soap", "household", 85, "500ml", "🧼"),
    ("h2", "Floor Cleaner", "household", 150, "1L", "🧹"),
    ("h3", "Tissue Paper", "household", 75, "2 rolls", "🧻"),
    ("h4", "LED Bulb", "household", 199, "9W", "💡"),
    ("p1", "Dog Food", "pets", 450, "1 kg", "🐕"),
    ("p2", "Cat Treats", "pets", 180, "100g", "🐱"),
    ("p3", "Pet Shampoo", "pets", 299, "250ml", "🧴"),
    ("p4", "Chew Toy", "pets", 150, "1 pc", "🦴"),
]

TICKETS = [
    (1, "Rajesh Kumar", "+91 98765 43210", "The app is very slow during peak hours. Please fix the loading issue."),
    (2, "Priya Sharma", "+91 87654 32109", "Unable to add items to cart. Getting an error message."),
    (3, "Amit Patel", "+91 76543 21098", "Payment failed but amount was deducted. Need refund."),
    (4, "Sneha Gupta", "+91 65432 10987", "Great service! But would love to see more payment options."),
    (5, "Vikram Singh", "+91 54321 09876", "Order was delayed by 30 minutes. Need compensation."),
    (6, "Anita Desai", "+91 43210 98765", "How do I change my delivery address? Can't find the option."),
    (7, "Rahul Mehta", "+91 32109 87654", "Excellent app! Very easy to use and fast delivery."),
    (8, "Kavita Nair", "+91 21098 76543", "Refund request for cancelled order. Order ID #12345."),
]

BUSINESS_DOCS = ["GST Certificate", "FSSAI License", "Trade License", "Aadhaar Card"]
BANKING_DOCS = ["PAN Card", "Bank Passbook Front Page"]
VERIFICATION_DETAILS = [
    ("Product List", "file"),
    ("Rack Photos", "camera"),
    ("Inside Store Photo", "camera"),
    ("Front Shop Photo", "camera"),
]


def seed_database(db: Session) -> None:
    if db.query(User).first() is not None:
        return

    settings = get_settings()
    password_hash = hash_password(settings.demo_password)

    admin = User(
        full_name="QuickQ Admin",
        email="admin@quickq.com",
        phone="9876543210",
        country_code="+91",
        password_hash=password_hash,
        role="admin",
    )
    merchant_user = User(
        full_name="Rajesh Kumar",
        email="merchant@quickq.com",
        phone="9876543210",
        country_code="+91",
        password_hash=password_hash,
        role="merchant",
    )
    customer = User(
        full_name="Demo Customer",
        email="customer@quickq.com",
        phone="9123456789",
        country_code="+91",
        password_hash=password_hash,
        role="customer",
    )
    db.add_all([admin, merchant_user, customer])
    db.flush()

    for store_id, name, locations in STORES:
        store = Store(id=store_id, name=name)
        db.add(store)
        db.flush()
        for loc in locations:
            db.add(StoreLocation(store_id=store.id, name=loc))

    for cat_id, name, icon, color in CATEGORIES:
        db.add(Category(id=cat_id, name=name, icon=icon, color=color))
    db.flush()

    for product_id, name, category_id, price, size, image in PRODUCTS:
        db.add(
            Product(
                id=product_id,
                name=name,
                category_id=category_id,
                price=price,
                size=size,
                image=image,
            )
        )

    db.add(PricingConfig(bag_cost=5, gst_percentage=5, handling_fee=5, platform_fee=2))

    for ticket_id, user_name, user_number, review in TICKETS:
        db.add(HelpDeskTicket(id=ticket_id, user_name=user_name, user_number=user_number, review=review))

    db.add(
        AdminMetric(
            total_fee_earned=2847,
            fee_collection_total_earned=1081,
            fee_collection_last_updated="31 January 2026",
            subscription_customer_total=2392,
            subscription_merchant_total=9481,
            subscription_merchant_dashboard=9964,
            customer_subscription_fee=299,
            merchant_subscription_fee=999,
        )
    )

    shops = [
        {
            "id": 1,
            "shop_id": "SHP001",
            "shop_name": "Fresh Mart",
            "transactions_done": 245,
            "billing_counters": 3,
            "is_verified": True,
            "owner_name": "Suresh Agarwal",
            "phone_number": "+91 98765 11111",
            "address": "123 MG Road, Mumbai, Maharashtra 400001",
            "ifsc_code": "HDFC0001234",
            "account_number": "1234567890123",
        },
        {
            "id": 2,
            "shop_id": "SHP002",
            "shop_name": "Daily Needs Store",
            "transactions_done": 189,
            "billing_counters": 2,
            "is_verified": False,
            "owner_name": "Priya Sharma",
            "phone_number": "+91 87654 22222",
            "address": "45 Park Street, Kolkata, West Bengal 700016",
            "ifsc_code": "ICIC0005678",
            "account_number": "9876543210987",
        },
        {
            "id": 3,
            "shop_id": "SHP003",
            "shop_name": "Super Bazaar",
            "transactions_done": 312,
            "billing_counters": 5,
            "is_verified": True,
            "owner_name": "Rajesh Kumar",
            "phone_number": "+91 76543 33333",
            "address": "78 Brigade Road, Bengaluru, Karnataka 560001",
            "ifsc_code": "SBIN0009012",
            "account_number": "4567890123456",
        },
        {
            "id": 4,
            "shop_id": "SHP004",
            "shop_name": "Quick Stop",
            "transactions_done": 156,
            "billing_counters": 2,
            "is_verified": False,
            "owner_name": "Amit Patel",
            "phone_number": "+91 65432 44444",
            "address": "12 Anna Salai, Chennai, Tamil Nadu 600002",
            "ifsc_code": "HDFC0003456",
            "account_number": "7890123456789",
        },
        {
            "id": 5,
            "shop_id": "SHP005",
            "shop_name": "Family Store",
            "transactions_done": 98,
            "billing_counters": 4,
            "is_verified": False,
            "owner_name": "Deepa Nair",
            "phone_number": "+91 54321 55555",
            "address": "56 MG Road, Kochi, Kerala 682011",
            "ifsc_code": "KKBK0007890",
            "account_number": "3210987654321",
        },
        {
            "id": 6,
            "shop_id": "SHP006",
            "shop_name": "Metro Mart",
            "transactions_done": 0,
            "billing_counters": 3,
            "is_verified": True,
            "owner_name": "Vikram Singh",
            "phone_number": "+91 43210 66666",
            "address": "90 Connaught Place, New Delhi, Delhi 110001",
            "ifsc_code": "HDFC0001234",
            "account_number": "6543210987654",
        },
    ]

    # Fee overview used City Grocers / Neighborhood Mart for SHP003/SHP005;
    # verification used Super Bazaar / Family Store. Both datasets are preserved
    # on the same shop_id as they appeared in the original screens.
    shops[2]["transactions_done"] = 312
    shops[4]["transactions_done"] = 98

    fee_txns = {
        "SHP001": [
            (1, "TXN001001", 1250, "UPI", 25),
            (2, "TXN001002", 3400, "Card", 68),
            (3, "TXN001003", 890, "Cash", 18),
            (4, "TXN001004", 2100, "UPI", 42),
            (5, "TXN001005", 4500, "Card", 90),
        ],
        "SHP002": [
            (1, "TXN002001", 560, "UPI", 11),
            (2, "TXN002002", 1200, "Card", 24),
            (3, "TXN002003", 780, "Cash", 16),
        ],
        "SHP003": [
            (1, "TXN003001", 2200, "UPI", 44),
            (2, "TXN003002", 1500, "Card", 30),
        ],
        "SHP004": [
            (1, "TXN004001", 990, "UPI", 20),
            (2, "TXN004002", 2100, "Card", 42),
        ],
        "SHP005": [
            (1, "TXN005001", 450, "Cash", 9),
            (2, "TXN005002", 1200, "UPI", 24),
        ],
    }

    for shop_data in shops:
        shop = MerchantShop(**shop_data)
        db.add(shop)
        db.flush()
        for name in BUSINESS_DOCS:
            db.add(MerchantDocument(shop_pk=shop.id, kind="business", name=name))
        for name in BANKING_DOCS:
            db.add(MerchantDocument(shop_pk=shop.id, kind="banking", name=name))
        for name, icon in VERIFICATION_DETAILS:
            db.add(MerchantDocument(shop_pk=shop.id, kind="verification", name=name, icon=icon))
        for txn in fee_txns.get(shop.shop_id, []):
            db.add(
                MerchantFeeTransaction(
                    shop_pk=shop.id,
                    transaction_id=txn[1],
                    amount_paid=txn[2],
                    mode_of_payment=txn[3],
                    fee_collected=txn[4],
                )
            )

    # Fee overview names that differ from verification names
    city = db.query(MerchantShop).filter_by(shop_id="SHP003").one()
    city.shop_name = "Super Bazaar"
    neighborhood = db.query(MerchantShop).filter_by(shop_id="SHP005").one()
    neighborhood.shop_name = "Family Store"

    customer_subs = [
        (1, "Arjun Nair", "SUB001", "15/1/2024", "15/1/2025"),
        (2, "Deepa Krishnan", "SUB002", "20/2/2024", "20/2/2025"),
        (3, "Karthik Menon", "SUB003", "5/3/2024", "5/3/2025"),
        (4, "Meera Iyer", "SUB004", "12/4/2024", "12/4/2025"),
        (5, "Rohan Pillai", "SUB005", "8/5/2024", "8/5/2025"),
        (6, "Sneha Reddy", "SUB006", "22/6/2024", "22/6/2025"),
        (7, "Vikram Shenoy", "SUB007", "10/7/2024", "10/7/2025"),
        (8, "Anita Nambiar", "SUB008", "18/8/2024", "18/8/2025"),
    ]
    for row in customer_subs:
        db.add(
            CustomerSubscriber(
                id=row[0],
                customer_name=row[1],
                transaction_id=row[2],
                subscribed_date=row[3],
                expires_on=row[4],
            )
        )

    merchant_subs = [
        (1, "Fresh Mart", "MSUB001", "1/1/2024", "1/1/2025"),
        (2, "Daily Needs Store", "MSUB002", "15/2/2024", "15/2/2025"),
        (3, "City Grocers", "MSUB003", "10/3/2024", "10/3/2025"),
        (4, "Quick Stop", "MSUB004", "5/4/2024", "5/4/2025"),
        (5, "Neighborhood Mart", "MSUB005", "20/5/2024", "20/5/2025"),
        (6, "Corner Shop", "MSUB006", "12/6/2024", "12/6/2025"),
        (7, "Metro Fresh", "MSUB007", "8/7/2024", "8/7/2025"),
        (8, "Green Valley Store", "MSUB008", "25/8/2024", "25/8/2025"),
        (9, "Sunrise Mart", "MSUB009", "14/9/2024", "14/9/2025"),
    ]
    for row in merchant_subs:
        db.add(
            MerchantSubscriber(
                id=row[0],
                shop_name=row[1],
                transaction_id=row[2],
                subscribed_date=row[3],
                expires_on=row[4],
            )
        )

    profile = MerchantProfile(
        user_id=merchant_user.id,
        name="Rajesh Kumar",
        email="rajesh.kumar@store.com",
        phone="+91 98765 43210",
        store_name="QuickMart Central",
        store_id="QM001",
        credits=12500,
        subscription_plan="Monthly",
        billing_counters=3,
        is_premium=True,
    )
    db.add(profile)
    db.flush()

    db.add_all(
        [
            MerchantHistoryEntry(profile_id=profile.id, date="2025-01-30", type="Sale", amount=2500, points=3750),
            MerchantHistoryEntry(
                profile_id=profile.id, date="2025-01-29", type="Fee", amount=-112, description="Platform fee"
            ),
            MerchantHistoryEntry(profile_id=profile.id, date="2025-01-28", type="Sale", amount=1800, points=2700),
            MerchantHistoryEntry(
                profile_id=profile.id, date="2025-01-27", type="Subscription", amount=-300, description="Monthly plan"
            ),
        ]
    )

    db.add_all(
        [
            MerchantSale(
                profile_id=profile.id,
                customer_name="Rajesh Kumar",
                mode_of_payment="UPI",
                subscription="Monthly",
                paid=2500,
                points=3750,
            ),
            MerchantSale(
                profile_id=profile.id,
                customer_name="Priya Sharma",
                mode_of_payment="Card",
                subscription="None",
                paid=1800,
                points=2700,
            ),
            MerchantSale(
                profile_id=profile.id,
                customer_name="Amit Patel",
                mode_of_payment="Cash",
                subscription="Yearly",
                paid=4200,
                points=6300,
            ),
            MerchantSale(
                profile_id=profile.id,
                customer_name="Sneha Reddy",
                mode_of_payment="Net Banking",
                subscription="Monthly",
                paid=3100,
                points=4650,
            ),
            MerchantSale(
                profile_id=profile.id,
                customer_name="Vikram Singh",
                mode_of_payment="UPI",
                subscription="None",
                paid=950,
                points=1425,
            ),
        ]
    )

    inventory = [
        ("grocery", 1, "/placeholder.svg", "Basmati Rice", "2025-12-15", "5kg", 50, 450),
        ("grocery", 2, "/placeholder.svg", "Toor Dal", "2025-08-20", "1kg", 80, 180),
        ("grocery", 3, "/placeholder.svg", "Sunflower Oil", "2025-06-10", "1L", 35, 150),
        ("snacks-drinks", 4, "/placeholder.svg", "Lays Classic", "2025-04-15", "150g", 100, 40),
        ("snacks-drinks", 5, "/placeholder.svg", "Coca Cola", "2025-09-30", "2L", 60, 90),
        ("snacks-drinks", 6, "/placeholder.svg", "Biscuits Pack", "2025-05-20", "500g", 45, 75),
        ("sports-fitness", 7, "/placeholder.svg", "Yoga Mat", "", "6mm", 20, 850),
        ("sports-fitness", 8, "/placeholder.svg", "Dumbbells Set", "", "5kg pair", 15, 1200),
        ("beauty-wellness", 9, "/placeholder.svg", "Face Cream", "2026-01-15", "100ml", 40, 350),
        ("beauty-wellness", 10, "/placeholder.svg", "Shampoo", "2025-11-30", "400ml", 55, 280),
        ("household-lifestyle", 11, "/placeholder.svg", "Detergent Powder", "2026-06-01", "2kg", 70, 320),
        ("household-lifestyle", 12, "/placeholder.svg", "Floor Cleaner", "2025-12-20", "1L", 45, 150),
        ("pets", 13, "/placeholder.svg", "Dog Food", "2025-10-15", "3kg", 25, 680),
        ("pets", 14, "/placeholder.svg", "Cat Treats", "2025-07-30", "250g", 35, 220),
    ]
    for row in inventory:
        db.add(
            InventoryItem(
                id=row[1],
                profile_id=profile.id,
                category=row[0],
                photo=row[2],
                name=row[3],
                exp_date=row[4],
                scale_size=row[5],
                qty=row[6],
                price=row[7],
            )
        )

    db.add_all(
        [
            MerchantFeeEntry(
                profile_id=profile.id, mode_of_payment="Card", no_of_transactions=45, platform_fee=112.5, total_amount=112.5
            ),
            MerchantFeeEntry(
                profile_id=profile.id, mode_of_payment="UPI", no_of_transactions=120, platform_fee=60, total_amount=60
            ),
            MerchantFeeEntry(
                profile_id=profile.id,
                mode_of_payment="Net Banking",
                no_of_transactions=25,
                platform_fee=37.5,
                total_amount=37.5,
            ),
            MerchantFeeEntry(
                profile_id=profile.id, mode_of_payment="Cash", no_of_transactions=80, platform_fee=0, total_amount=0
            ),
        ]
    )

    db.commit()
