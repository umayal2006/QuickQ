import mongoose, { Schema, Document } from "mongoose";

export interface IMenuItem extends Document {
  name: string;
  description?: string;
  price: number; // authoritative price - never trust client-sent price
  category: string;
  isAvailable: boolean;
  imageUrl?: string;
  createdAt: Date;
}

const menuItemSchema = new Schema<IMenuItem>({
  name: { type: String, required: true },
  description: { type: String, default: "" },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  isAvailable: { type: Boolean, default: true },
  imageUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IMenuItem>("MenuItem", menuItemSchema);
