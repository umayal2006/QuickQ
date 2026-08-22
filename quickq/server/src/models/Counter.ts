import mongoose, { Schema, Document } from "mongoose";

// A "Counter" represents a physical service point: a table, counter, or
// collection window. Each one gets a unique QR code that deep-links the
// customer straight into the ordering flow with location context attached.
export interface ICounter extends Document {
  label: string; // e.g. "Table 4", "Counter 2", "Window A"
  code: string; // short unique code embedded in the QR URL
  location?: string; // e.g. "Main Canteen"
  isActive: boolean;
  createdAt: Date;
}

const counterSchema = new Schema<ICounter>({
  label: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  location: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<ICounter>("Counter", counterSchema);
