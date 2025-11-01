// adminController.js
import Admin from "../modals/adminModel.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/config.js';

// ===== Register Admin =====
export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const admin = new Admin({ name, email, password });
    await admin.save();

    res.status(201).json({ message: "Admin registered successfully", admin });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== Login Admin =====
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const isUsersExists = await Admin.findOne({
      email: email.toLowerCase()
    }).select("+password");

    if (!isUsersExists) {
      return res.status(400).json({ error: 'Invalid email, please try again' });
    }

    const isPasswordCorrect = await isUsersExists.comparePassword(password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ error: 'Incorrect password' });
    }

    const expiresIn = 7 * 24 * 60 * 60; // 7 days
    const token = jwt.sign({ _id: isUsersExists._id }, JWT_SECRET, { expiresIn });

    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // true in production with HTTPS
      maxAge: expiresIn * 1000
    });

    isUsersExists.password = undefined;

    res.status(200).json({
      message: 'Login successful',
      user: isUsersExists,
      token,
      expiresIn
    });

  } catch (err) {
    console.error('error at loginUser', err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};


// ===== Get All Admins =====
export const getAdmins = async (req, res) => {
  try {
    const admins = await Admin.find();
    res.status(200).json(admins);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== Update Admin =====
export const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(id, updates, { new: true });
    if (!updatedAdmin) return res.status(404).json({ message: "Admin not found" });

    res.status(200).json({ message: "Admin updated successfully", updatedAdmin });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


