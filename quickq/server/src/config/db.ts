import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/quickq";
  try {
    await mongoose.connect(uri);
    console.log(`[quickq] MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.error("[quickq] MongoDB connection failed:", err);
    process.exit(1);
  }
};
