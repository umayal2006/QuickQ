import mongoose, { Schema, Document, Types } from "mongoose";

export type OrderStatus =
  | "NEW"
  | "ACCEPTED"
  | "PREPARING"
  | "READY"
  | "COMPLETED"
  | "CANCELLED";

export interface IOrderItem {
  menuItem: Types.ObjectId;
  name: string; // snapshot at order time
  price: number; // snapshot at order time (server-side, authoritative)
  quantity: number;
}

export interface IOrder extends Document {
  orderId: string; // human-readable unique id, e.g. QQ-2026-08124
  orderToken: string; // opaque one-time validation token (uuid)
  counter: Types.ObjectId;
  customer?: Types.ObjectId;
  customerName?: string;
  items: IOrderItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: "PENDING" | "PAID" | "FAILED";
  isValidated: boolean; // one-time validation flag - flips true on collection
  validatedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    menuItem: { type: Schema.Types.ObjectId, ref: "MenuItem", required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const orderSchema = new Schema<IOrder>(
  {
    orderId: { type: String, required: true, unique: true },
    orderToken: { type: String, required: true, unique: true },
    counter: { type: Schema.Types.ObjectId, ref: "Counter", required: true },
    customer: { type: Schema.Types.ObjectId, ref: "User" },
    customerName: { type: String },
    items: { type: [orderItemSchema], required: true },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["NEW", "ACCEPTED", "PREPARING", "READY", "COMPLETED", "CANCELLED"],
      default: "NEW",
    },
    paymentStatus: { type: String, enum: ["PENDING", "PAID", "FAILED"], default: "PENDING" },
    isValidated: { type: Boolean, default: false },
    validatedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model<IOrder>("Order", orderSchema);
