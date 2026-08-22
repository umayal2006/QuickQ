import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db";
import User from "./models/User";
import MenuItem from "./models/MenuItem";
import Counter from "./models/Counter";

// Seeds a demo admin, a demo staff account, a couple of counters, and a
// sample canteen menu so the app is demo-able immediately after cloning.
const run = async () => {
  await connectDB();

  await Promise.all([User.deleteMany({}), MenuItem.deleteMany({}), Counter.deleteMany({})]);

  const passwordHash = await bcrypt.hash("password123", 10);
  await User.create([
    { name: "Admin User", email: "admin@quickq.dev", passwordHash, role: "admin" },
    { name: "Staff User", email: "staff@quickq.dev", passwordHash, role: "staff" },
  ]);

  await Counter.create([
    { label: "Counter 1", code: "cnt-001", location: "Main Canteen" },
    { label: "Table 4", code: "tbl-004", location: "Main Canteen" },
  ]);

  await MenuItem.create([
    { name: "Masala Dosa", price: 45, category: "Breakfast", description: "Crispy dosa with potato masala" },
    { name: "Veg Sandwich", price: 40, category: "Snacks", description: "Grilled sandwich with veggies" },
    { name: "Cold Coffee", price: 60, category: "Beverages", description: "Chilled coffee with ice cream" },
    { name: "Paneer Roll", price: 70, category: "Snacks", description: "Paneer stuffed roll" },
    { name: "Veg Biryani", price: 90, category: "Lunch", description: "Aromatic veg biryani with raita" },
    { name: "Samosa", price: 15, category: "Snacks", description: "Crispy fried samosa" },
  ]);

  console.log("[quickq] Seed complete.");
  console.log("Admin login: admin@quickq.dev / password123");
  console.log("Staff login: staff@quickq.dev / password123");
  console.log("Try counter codes: cnt-001, tbl-004");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
