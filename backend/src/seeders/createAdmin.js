import dotenv from "dotenv";
import mongoose from "mongoose";
import Admin from "../models/admin.model.js";

dotenv.config();

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "ecommerce" });

    console.log("DB Connected");

    const admin = new Admin({
      email: "kenil@yopamil.com",
      password: "123456",
      role: "admin",
    });

    await admin.save();

    console.log("Admin created successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seeder error:", err);
    process.exit(1);
  }
}

run();
