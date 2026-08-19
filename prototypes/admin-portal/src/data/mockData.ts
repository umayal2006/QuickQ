// QuickQ Admin Portal Mock Data

export interface HelpDeskTicket {
  id: number;
  userName: string;
  userNumber: string;
  review: string;
}

export interface Shop {
  id: string;
  name: string;
  transactionsDone: number;
  ownerName: string;
  phone: string;
  address: string;
  billingCounters: number;
}

export interface Transaction {
  id: string;
  transactionId: string;
  amountPaid: number;
  modeOfPayment: string;
  feeCollected: number;
}

export interface CustomerSubscription {
  id: number;
  customerName: string;
  transactionId: string;
  subscribedDate: string;
  expiresOn: string;
}

export interface MerchantSubscription {
  id: number;
  merchantName: string;
  billingCounters: number;
  subscriptionPerCounter: number;
  totalAmount: number;
}

export interface MerchantVerification {
  id: number;
  shopId: string;
  shopName: string;
  billingCounters: number;
  isVerified: boolean;
  ownerName: string;
  phone: string;
  address: string;
  documents: {
    gstCertificate: boolean;
    fssaiLicense: boolean;
    tradeLicense: boolean;
    aadhaarCard: boolean;
    panCard: boolean;
    bankPassbook: boolean;
    ifscCode: string;
    accountNumber: string;
    productList: boolean;
    rackPhotos: boolean;
    insideStorePhoto: boolean;
    frontShopPhoto: boolean;
  };
}

// Help Desk Tickets
export const helpDeskTickets: HelpDeskTicket[] = [
  { id: 1, userName: "Umayal Saravanan", userNumber: "+91 98765 43210", review: "The app is very slow during peak hours. Please fix the loading issue." },
  { id: 2, userName: "Thoshini", userNumber: "+91 87654 32109", review: "Unable to add items to cart. Getting an error message." },
  { id: 3, userName: "Janaanii", userNumber: "+91 76543 21098", review: "Payment failed but amount was deducted. Need refund." },
  { id: 4, userName: "Vidheshkaran", userNumber: "+91 65432 10987", review: "Great service! But would love to see more payment options." },
  { id: 5, userName: "Ashwin", userNumber: "+91 54321 09876", review: "Order was delayed by 30 minutes. Need compensation." },
  { id: 6, userName: "Tharun", userNumber: "+91 43210 98765", review: "How do I change my delivery address? Can't find the option." },
  { id: 7, userName: "vijayalakshmi", userNumber: "+91 32109 87654", review: "Excellent app! Very easy to use and fast delivery." },
  { id: 8, userName: "Vandana", userNumber: "+91 21098 76543", review: "The subscription plan is too expensive. Please reduce prices." },
];

// Shops for Fee Collection
export const shops: Shop[] = [
  { id: "SHP001", name: "Fresh Mart", transactionsDone: 245, ownerName: "Adithya jayant", phone: "+91 98765 11111", address: "123 MG Road, Mumbai", billingCounters: 3 },
  { id: "SHP002", name: "Daily Needs Store", transactionsDone: 189, ownerName: "Aadhirsha", phone: "+91 98765 22222", address: "456 Gandhi Nagar, Delhi", billingCounters: 2 },
  { id: "SHP003", name: "Super Bazaar", transactionsDone: 412, ownerName: "Subarna ", phone: "+91 98765 33333", address: "789 Park Street, Kolkata", billingCounters: 5 },
  { id: "SHP004", name: "Quick Stop", transactionsDone: 156, ownerName: "priyanka", phone: "+91 98765 44444", address: "321 Brigade Road, Bangalore", billingCounters: 2 },
  { id: "SHP005", name: "Family Store", transactionsDone: 298, ownerName: "Sowmiya", phone: "+91 98765 55555", address: "654 Anna Salai, Chennai", billingCounters: 4 },
  { id: "SHP006", name: "Metro Mart", transactionsDone: 367, ownerName: "Akshaya", phone: "+91 98765 66666", address: "987 FC Road, Pune", billingCounters: 3 },
];

// Transactions for each shop
export const shopTransactions: Record<string, Transaction[]> = {
  "SHP001": [
    { id: "1", transactionId: "TXN001001", amountPaid: 1250, modeOfPayment: "UPI", feeCollected: 25 },
    { id: "2", transactionId: "TXN001002", amountPaid: 3400, modeOfPayment: "Card", feeCollected: 68 },
    { id: "3", transactionId: "TXN001003", amountPaid: 890, modeOfPayment: "Cash", feeCollected: 18 },
    { id: "4", transactionId: "TXN001004", amountPaid: 2100, modeOfPayment: "UPI", feeCollected: 42 },
    { id: "5", transactionId: "TXN001005", amountPaid: 4500, modeOfPayment: "Card", feeCollected: 90 },
  ],
  "SHP002": [
    { id: "1", transactionId: "TXN002001", amountPaid: 780, modeOfPayment: "UPI", feeCollected: 16 },
    { id: "2", transactionId: "TXN002002", amountPaid: 1560, modeOfPayment: "Cash", feeCollected: 31 },
    { id: "3", transactionId: "TXN002003", amountPaid: 2340, modeOfPayment: "Card", feeCollected: 47 },
  ],
  "SHP003": [
    { id: "1", transactionId: "TXN003001", amountPaid: 5600, modeOfPayment: "Card", feeCollected: 112 },
    { id: "2", transactionId: "TXN003002", amountPaid: 1890, modeOfPayment: "UPI", feeCollected: 38 },
    { id: "3", transactionId: "TXN003003", amountPaid: 3200, modeOfPayment: "UPI", feeCollected: 64 },
    { id: "4", transactionId: "TXN003004", amountPaid: 4100, modeOfPayment: "Cash", feeCollected: 82 },
  ],
  "SHP004": [
    { id: "1", transactionId: "TXN004001", amountPaid: 950, modeOfPayment: "UPI", feeCollected: 19 },
    { id: "2", transactionId: "TXN004002", amountPaid: 1750, modeOfPayment: "Card", feeCollected: 35 },
  ],
  "SHP005": [
    { id: "1", transactionId: "TXN005001", amountPaid: 2800, modeOfPayment: "Card", feeCollected: 56 },
    { id: "2", transactionId: "TXN005002", amountPaid: 1400, modeOfPayment: "UPI", feeCollected: 28 },
    { id: "3", transactionId: "TXN005003", amountPaid: 3600, modeOfPayment: "Cash", feeCollected: 72 },
  ],
  "SHP006": [
    { id: "1", transactionId: "TXN006001", amountPaid: 4200, modeOfPayment: "Card", feeCollected: 84 },
    { id: "2", transactionId: "TXN006002", amountPaid: 1900, modeOfPayment: "UPI", feeCollected: 38 },
    { id: "3", transactionId: "TXN006003", amountPaid: 2700, modeOfPayment: "UPI", feeCollected: 54 },
    { id: "4", transactionId: "TXN006004", amountPaid: 3100, modeOfPayment: "Cash", feeCollected: 62 },
  ],
};

// Customer Subscriptions
export const customerSubscriptions: CustomerSubscription[] = [
  { id: 1, customerName: "Umayal", transactionId: "SUB001", subscribedDate: "2024-01-15", expiresOn: "2025-01-15" },
  { id: 2, customerName: "Thoshini ", transactionId: "SUB002", subscribedDate: "2024-02-20", expiresOn: "2025-02-20" },
  { id: 3, customerName: "janaanii", transactionId: "SUB003", subscribedDate: "2024-03-10", expiresOn: "2025-03-10" },
  { id: 4, customerName: "Vidheshkaran", transactionId: "SUB004", subscribedDate: "2024-04-05", expiresOn: "2025-04-05" },
  { id: 5, customerName: "Ashwin", transactionId: "SUB005", subscribedDate: "2024-05-18", expiresOn: "2025-05-18" },
  { id: 6, customerName: "jaishree", transactionId: "SUB006", subscribedDate: "2024-06-22", expiresOn: "2025-06-22" },
  { id: 7, customerName: "iniya", transactionId: "SUB007", subscribedDate: "2024-07-30", expiresOn: "2025-07-30" },
  { id: 8, customerName: "Akshaya", transactionId: "SUB008", subscribedDate: "2024-08-12", expiresOn: "2025-08-12" },
];

export const CUSTOMER_SUBSCRIPTION_FEE = 299;

// Merchant Subscriptions
export const merchantSubscriptions: MerchantSubscription[] = [
  { id: 1, merchantName: "Fresh Mart", billingCounters: 3, subscriptionPerCounter: 499, totalAmount: 1497 },
  { id: 2, merchantName: "Daily Needs Store", billingCounters: 2, subscriptionPerCounter: 499, totalAmount: 998 },
  { id: 3, merchantName: "Super Bazaar", billingCounters: 5, subscriptionPerCounter: 499, totalAmount: 2495 },
  { id: 4, merchantName: "Quick Stop", billingCounters: 2, subscriptionPerCounter: 499, totalAmount: 998 },
  { id: 5, merchantName: "Family Store", billingCounters: 4, subscriptionPerCounter: 499, totalAmount: 1996 },
  { id: 6, merchantName: "Metro Mart", billingCounters: 3, subscriptionPerCounter: 499, totalAmount: 1497 },
];

// Merchant Verification Data
export const merchantVerifications: MerchantVerification[] = [
  {
    id: 1,
    shopId: "SHP001",
    shopName: "Fresh Mart",
    billingCounters: 3,
    isVerified: true,
    ownerName: "Adithya jayant",
    phone: "+91 98765 11111",
    address: "123 MG Road, Mumbai, Maharashtra 400001",
    documents: {
      gstCertificate: true,
      fssaiLicense: true,
      tradeLicense: true,
      aadhaarCard: true,
      panCard: true,
      bankPassbook: true,
      ifscCode: "HDFC0001234",
      accountNumber: "1234567890123",
      productList: true,
      rackPhotos: true,
      insideStorePhoto: true,
      frontShopPhoto: true,
    },
  },
  {
    id: 2,
    shopId: "SHP002",
    shopName: "Daily Needs Store",
    billingCounters: 2,
    isVerified: false,
    ownerName: "Meena ",
    phone: "+91 98765 22222",
    address: "456 Gandhi Nagar, Delhi 110001",
    documents: {
      gstCertificate: true,
      fssaiLicense: false,
      tradeLicense: true,
      aadhaarCard: true,
      panCard: true,
      bankPassbook: true,
      ifscCode: "ICIC0005678",
      accountNumber: "9876543210123",
      productList: true,
      rackPhotos: false,
      insideStorePhoto: true,
      frontShopPhoto: true,
    },
  },
  {
    id: 3,
    shopId: "SHP003",
    shopName: "Super Bazaar",
    billingCounters: 5,
    isVerified: true,
    ownerName: "Rakesh ",
    phone: "+91 98765 33333",
    address: "789 Park Street, Kolkata, West Bengal 700016",
    documents: {
      gstCertificate: true,
      fssaiLicense: true,
      tradeLicense: true,
      aadhaarCard: true,
      panCard: true,
      bankPassbook: true,
      ifscCode: "SBIN0009012",
      accountNumber: "5678901234567",
      productList: true,
      rackPhotos: true,
      insideStorePhoto: true,
      frontShopPhoto: true,
    },
  },
  {
    id: 4,
    shopId: "SHP004",
    shopName: "Quick Stop",
    billingCounters: 2,
    isVerified: false,
    ownerName: "Anita ",
    phone: "+91 98765 44444",
    address: "321 Brigade Road, Bangalore, Karnataka 560001",
    documents: {
      gstCertificate: false,
      fssaiLicense: false,
      tradeLicense: true,
      aadhaarCard: true,
      panCard: true,
      bankPassbook: false,
      ifscCode: "AXIS0003456",
      accountNumber: "3456789012345",
      productList: false,
      rackPhotos: false,
      insideStorePhoto: false,
      frontShopPhoto: true,
    },
  },
  {
    id: 5,
    shopId: "SHP005",
    shopName: "Family Store",
    billingCounters: 4,
    isVerified: false,
    ownerName: "Mohan ",
    phone: "+91 98765 55555",
    address: "654 Anna Salai, Chennai, Tamil Nadu 600002",
    documents: {
      gstCertificate: true,
      fssaiLicense: true,
      tradeLicense: false,
      aadhaarCard: true,
      panCard: true,
      bankPassbook: true,
      ifscCode: "PUNB0007890",
      accountNumber: "7890123456789",
      productList: true,
      rackPhotos: true,
      insideStorePhoto: false,
      frontShopPhoto: true,
    },
  },
  {
    id: 6,
    shopId: "SHP006",
    shopName: "Metro Mart",
    billingCounters: 3,
    isVerified: true,
    ownerName: "Lakshmi Iyer",
    phone: "+91 98765 66666",
    address: "987 FC Road, Pune, Maharashtra 411004",
    documents: {
      gstCertificate: true,
      fssaiLicense: true,
      tradeLicense: true,
      aadhaarCard: true,
      panCard: true,
      bankPassbook: true,
      ifscCode: "KOTAK0001234",
      accountNumber: "0123456789012",
      productList: true,
      rackPhotos: true,
      insideStorePhoto: true,
      frontShopPhoto: true,
    },
  },
];

// Calculate totals
export const getTotalFeeEarned = () => {
  let total = 0;
  Object.values(shopTransactions).forEach((transactions) => {
    transactions.forEach((t) => {
      total += t.feeCollected;
    });
  });
  return total;
};

export const getTotalCustomerSubscriptionEarnings = () => {
  return customerSubscriptions.length * CUSTOMER_SUBSCRIPTION_FEE;
};

export const getTotalMerchantSubscriptionEarnings = () => {
  return merchantSubscriptions.reduce((sum, m) => sum + m.totalAmount, 0);
};
