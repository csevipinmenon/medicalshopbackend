// One-time script to create an admin user.
// Run with: npm run seed:admin
// Edit the details below before running, or override with env vars.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");

const run = async () => {
  await connectDB();

  const name = process.env.ADMIN_NAME || "Shop Admin";
  const email = process.env.ADMIN_EMAIL || "admin@medicalshop.com";
  const password = process.env.ADMIN_PASSWORD || "Admin@123";

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Admin with email ${email} already exists.`);
    process.exit(0);
  }

  const admin = await User.create({ name, email, password, role: "admin" });
  console.log("Admin user created successfully:");
  console.log(`  Email: ${admin.email}`);
  console.log(`  Password: ${password}`);
  console.log("Please log in and change the password if needed.");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
