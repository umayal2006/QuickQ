export type UserRole = "customer" | "admin" | "staff";

export interface MenuItem {
  _id: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  isAvailable: boolean;
}

export interface Counter {
  _id: string;
  label: string;
  code: string;
  location?: string;
  isActive: boolean;
}

export type OrderStatus = "NEW" | "ACCEPTED" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";

export interface OrderItem {
  menuItem: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  _id: string;
  orderId: string;
  orderToken: string;
  counter: string;
  customerName?: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: "PENDING" | "PAID" | "FAILED";
  isValidated: boolean;
  createdAt: string;
}
