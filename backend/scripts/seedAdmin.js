import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "../models/user.js";

dotenv.config();

const adminData = {
  name: "Admin User",
  email: process.env.EMAIL, 
  role: "admin",
  password: process.env.PASSWORD,
};

const seedAdmin = async () => {
  try {
    const { name, email, role, password } = adminData;
    if (!name || !email || !role || !password) {
      console.error("Admin seeding failed: One or more fields are empty.");
      return;
    }

    const existing = await User.findOne({ email });
    if (existing) {
      console.warn("Admin already exists, skipping creation.");
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = new User({ name, email, role, password: passwordHash });
    await user.save();

    console.log("Admin seeded successfully.");
  } catch (error) {
    console.error("Admin seeding failed:", error);
  }
};

export default seedAdmin;
