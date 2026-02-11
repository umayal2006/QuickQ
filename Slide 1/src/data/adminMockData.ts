// QuickQ Admin Portal - mock data for dashboard

export const helpDeskTicketsCount = 8;

export interface HelpDeskTicket {
  id: number;
  userName: string;
  userNumber: string;
  review: string;
}

export const helpDeskTickets: HelpDeskTicket[] = [
  {
    id: 1,
    userName: "Rajesh Kumar",
    userNumber: "+91 98765 43210",
    review: "The app is very slow during peak hours. Please fix the loading issue.",
  },
  {
    id: 2,
    userName: "Priya Sharma",
    userNumber: "+91 87654 32109",
    review: "Unable to add items to cart. Getting an error message.",
  },
  {
    id: 3,
    userName: "Amit Patel",
    userNumber: "+91 76543 21098",
    review: "Payment failed but amount was deducted. Need refund.",
  },
  {
    id: 4,
    userName: "Sneha Gupta",
    userNumber: "+91 65432 10987",
    review: "Great service! But would love to see more payment options.",
  },
  {
    id: 5,
    userName: "Vikram Singh",
    userNumber: "+91 54321 09876",
    review: "Order was delayed by 30 minutes. Need compensation.",
  },
  {
    id: 6,
    userName: "Anita Desai",
    userNumber: "+91 43210 98765",
    review: "How do I change my delivery address? Can't find the option.",
  },
  {
    id: 7,
    userName: "Rahul Mehta",
    userNumber: "+91 32109 87654",
    review: "Excellent app! Very easy to use and fast delivery.",
  },
  {
    id: 8,
    userName: "Kavita Nair",
    userNumber: "+91 21098 76543",
    review: "Refund request for cancelled order. Order ID #12345.",
  },
];
export const getTotalFeeEarned = () => 2847;
export const getTotalCustomerSubscriptionEarnings = () => 2392;
export const getTotalMerchantSubscriptionEarnings = () => 9964;

// Fee Collection page
export const feeCollectionTotalEarned = 1081;
export const feeCollectionLastUpdated = "31 January 2026";

export interface MerchantFeeOverviewItem {
  id: number;
  shopId: string;
  shopName: string;
  transactionsDone: number;
}

export const merchantFeeOverview: MerchantFeeOverviewItem[] = [
  { id: 1, shopId: "SHP001", shopName: "Fresh Mart", transactionsDone: 245 },
  { id: 2, shopId: "SHP002", shopName: "Daily Needs Store", transactionsDone: 189 },
  { id: 3, shopId: "SHP003", shopName: "City Grocers", transactionsDone: 312 },
  { id: 4, shopId: "SHP004", shopName: "Quick Stop", transactionsDone: 156 },
  { id: 5, shopId: "SHP005", shopName: "Neighborhood Mart", transactionsDone: 98 },
];

export type PaymentMode = "UPI" | "Card" | "Cash";

export interface MerchantTransaction {
  id: number;
  transactionId: string;
  amountPaid: number;
  modeOfPayment: PaymentMode;
  feeCollected: number;
}

export const merchantTransactionDetails: Record<string, MerchantTransaction[]> = {
  SHP001: [
    { id: 1, transactionId: "TXN001001", amountPaid: 1250, modeOfPayment: "UPI", feeCollected: 25 },
    { id: 2, transactionId: "TXN001002", amountPaid: 3400, modeOfPayment: "Card", feeCollected: 68 },
    { id: 3, transactionId: "TXN001003", amountPaid: 890, modeOfPayment: "Cash", feeCollected: 18 },
    { id: 4, transactionId: "TXN001004", amountPaid: 2100, modeOfPayment: "UPI", feeCollected: 42 },
    { id: 5, transactionId: "TXN001005", amountPaid: 4500, modeOfPayment: "Card", feeCollected: 90 },
  ],
  SHP002: [
    { id: 1, transactionId: "TXN002001", amountPaid: 560, modeOfPayment: "UPI", feeCollected: 11 },
    { id: 2, transactionId: "TXN002002", amountPaid: 1200, modeOfPayment: "Card", feeCollected: 24 },
    { id: 3, transactionId: "TXN002003", amountPaid: 780, modeOfPayment: "Cash", feeCollected: 16 },
  ],
  SHP003: [
    { id: 1, transactionId: "TXN003001", amountPaid: 2200, modeOfPayment: "UPI", feeCollected: 44 },
    { id: 2, transactionId: "TXN003002", amountPaid: 1500, modeOfPayment: "Card", feeCollected: 30 },
  ],
  SHP004: [
    { id: 1, transactionId: "TXN004001", amountPaid: 990, modeOfPayment: "UPI", feeCollected: 20 },
    { id: 2, transactionId: "TXN004002", amountPaid: 2100, modeOfPayment: "Card", feeCollected: 42 },
  ],
  SHP005: [
    { id: 1, transactionId: "TXN005001", amountPaid: 450, modeOfPayment: "Cash", feeCollected: 9 },
    { id: 2, transactionId: "TXN005002", amountPaid: 1200, modeOfPayment: "UPI", feeCollected: 24 },
  ],
};

// Subscriptions page
export const subscriptionCustomerTotal = 2392;
export const subscriptionMerchantTotal = 9481;
export const subscriptionGrandTotal = 11873;
export const customerSubscriptionFee = 299;
export const merchantSubscriptionFee = 999;

export interface CustomerSubscriber {
  id: number;
  customerName: string;
  transactionId: string;
  subscribedDate: string;
  expiresOn: string;
}

export const customerSubscribers: CustomerSubscriber[] = [
  { id: 1, customerName: "Arjun Nair", transactionId: "SUB001", subscribedDate: "15/1/2024", expiresOn: "15/1/2025" },
  { id: 2, customerName: "Deepa Krishnan", transactionId: "SUB002", subscribedDate: "20/2/2024", expiresOn: "20/2/2025" },
  { id: 3, customerName: "Karthik Menon", transactionId: "SUB003", subscribedDate: "5/3/2024", expiresOn: "5/3/2025" },
  { id: 4, customerName: "Meera Iyer", transactionId: "SUB004", subscribedDate: "12/4/2024", expiresOn: "12/4/2025" },
  { id: 5, customerName: "Rohan Pillai", transactionId: "SUB005", subscribedDate: "8/5/2024", expiresOn: "8/5/2025" },
  { id: 6, customerName: "Sneha Reddy", transactionId: "SUB006", subscribedDate: "22/6/2024", expiresOn: "22/6/2025" },
  { id: 7, customerName: "Vikram Shenoy", transactionId: "SUB007", subscribedDate: "10/7/2024", expiresOn: "10/7/2025" },
  { id: 8, customerName: "Anita Nambiar", transactionId: "SUB008", subscribedDate: "18/8/2024", expiresOn: "18/8/2025" },
];

export interface MerchantSubscriber {
  id: number;
  shopName: string;
  transactionId: string;
  subscribedDate: string;
  expiresOn: string;
}

export const merchantSubscribers: MerchantSubscriber[] = [
  { id: 1, shopName: "Fresh Mart", transactionId: "MSUB001", subscribedDate: "1/1/2024", expiresOn: "1/1/2025" },
  { id: 2, shopName: "Daily Needs Store", transactionId: "MSUB002", subscribedDate: "15/2/2024", expiresOn: "15/2/2025" },
  { id: 3, shopName: "City Grocers", transactionId: "MSUB003", subscribedDate: "10/3/2024", expiresOn: "10/3/2025" },
  { id: 4, shopName: "Quick Stop", transactionId: "MSUB004", subscribedDate: "5/4/2024", expiresOn: "5/4/2025" },
  { id: 5, shopName: "Neighborhood Mart", transactionId: "MSUB005", subscribedDate: "20/5/2024", expiresOn: "20/5/2025" },
  { id: 6, shopName: "Corner Shop", transactionId: "MSUB006", subscribedDate: "12/6/2024", expiresOn: "12/6/2025" },
  { id: 7, shopName: "Metro Fresh", transactionId: "MSUB007", subscribedDate: "8/7/2024", expiresOn: "8/7/2025" },
  { id: 8, shopName: "Green Valley Store", transactionId: "MSUB008", subscribedDate: "25/8/2024", expiresOn: "25/8/2025" },
  { id: 9, shopName: "Sunrise Mart", transactionId: "MSUB009", subscribedDate: "14/9/2024", expiresOn: "14/9/2025" },
];

export interface MerchantVerification {
  id: number;
  shopId: string;
  shopName: string;
  billingCounters: number;
  isVerified: boolean;
}

export const merchantVerifications: MerchantVerification[] = [
  { id: 1, shopId: "SHP001", shopName: "Fresh Mart", billingCounters: 3, isVerified: true },
  { id: 2, shopId: "SHP002", shopName: "Daily Needs Store", billingCounters: 2, isVerified: false },
  { id: 3, shopId: "SHP003", shopName: "Super Bazaar", billingCounters: 5, isVerified: true },
  { id: 4, shopId: "SHP004", shopName: "Quick Stop", billingCounters: 2, isVerified: false },
  { id: 5, shopId: "SHP005", shopName: "Family Store", billingCounters: 4, isVerified: false },
  { id: 6, shopId: "SHP006", shopName: "Metro Mart", billingCounters: 3, isVerified: true },
];

export const verifiedCount = merchantVerifications.filter((m) => m.isVerified).length;
export const pendingVerificationsCount =
  merchantVerifications.filter((m) => !m.isVerified).length;

// Verification documents detail page
export type VerificationDetailIcon = "file" | "camera";

export interface VerificationDetailItem {
  name: string;
  icon: VerificationDetailIcon;
}

export interface MerchantVerificationDetail {
  shopId: string;
  shopName: string;
  ownerName: string;
  phoneNumber: string;
  address: string;
  businessDocuments: string[];
  bankingDocuments: string[];
  ifscCode: string;
  accountNumber: string;
  verificationDetails: VerificationDetailItem[];
}

const defaultVerificationDetails: VerificationDetailItem[] = [
  { name: "Product List", icon: "file" },
  { name: "Rack Photos", icon: "camera" },
  { name: "Inside Store Photo", icon: "camera" },
  { name: "Front Shop Photo", icon: "camera" },
];

const defaultBusinessDocuments = [
  "GST Certificate",
  "FSSAI License",
  "Trade License",
  "Aadhaar Card",
];
const defaultBankingDocuments = ["PAN Card", "Bank Passbook Front Page"];

export const merchantVerificationDetails: Record<string, MerchantVerificationDetail> = {
  SHP001: {
    shopId: "SHP001",
    shopName: "Fresh Mart",
    ownerName: "Suresh Agarwal",
    phoneNumber: "+91 98765 11111",
    address: "123 MG Road, Mumbai, Maharashtra 400001",
    businessDocuments: defaultBusinessDocuments,
    bankingDocuments: defaultBankingDocuments,
    ifscCode: "HDFC0001234",
    accountNumber: "1234567890123",
    verificationDetails: defaultVerificationDetails,
  },
  SHP002: {
    shopId: "SHP002",
    shopName: "Daily Needs Store",
    ownerName: "Priya Sharma",
    phoneNumber: "+91 87654 22222",
    address: "45 Park Street, Kolkata, West Bengal 700016",
    businessDocuments: defaultBusinessDocuments,
    bankingDocuments: defaultBankingDocuments,
    ifscCode: "ICIC0005678",
    accountNumber: "9876543210987",
    verificationDetails: defaultVerificationDetails,
  },
  SHP003: {
    shopId: "SHP003",
    shopName: "Super Bazaar",
    ownerName: "Rajesh Kumar",
    phoneNumber: "+91 76543 33333",
    address: "78 Brigade Road, Bengaluru, Karnataka 560001",
    businessDocuments: defaultBusinessDocuments,
    bankingDocuments: defaultBankingDocuments,
    ifscCode: "SBIN0009012",
    accountNumber: "4567890123456",
    verificationDetails: defaultVerificationDetails,
  },
  SHP004: {
    shopId: "SHP004",
    shopName: "Quick Stop",
    ownerName: "Amit Patel",
    phoneNumber: "+91 65432 44444",
    address: "12 Anna Salai, Chennai, Tamil Nadu 600002",
    businessDocuments: defaultBusinessDocuments,
    bankingDocuments: defaultBankingDocuments,
    ifscCode: "HDFC0003456",
    accountNumber: "7890123456789",
    verificationDetails: defaultVerificationDetails,
  },
  SHP005: {
    shopId: "SHP005",
    shopName: "Family Store",
    ownerName: "Deepa Nair",
    phoneNumber: "+91 54321 55555",
    address: "56 MG Road, Kochi, Kerala 682011",
    businessDocuments: defaultBusinessDocuments,
    bankingDocuments: defaultBankingDocuments,
    ifscCode: "KKBK0007890",
    accountNumber: "3210987654321",
    verificationDetails: defaultVerificationDetails,
  },
  SHP006: {
    shopId: "SHP006",
    shopName: "Metro Mart",
    ownerName: "Vikram Singh",
    phoneNumber: "+91 43210 66666",
    address: "90 Connaught Place, New Delhi, Delhi 110001",
    businessDocuments: defaultBusinessDocuments,
    bankingDocuments: defaultBankingDocuments,
    ifscCode: "HDFC0001234",
    accountNumber: "6543210987654",
    verificationDetails: defaultVerificationDetails,
  },
};

export const getMerchantVerificationDetail = (shopId: string): MerchantVerificationDetail | null =>
  merchantVerificationDetails[shopId] ?? null;
