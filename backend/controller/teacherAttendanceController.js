import TeacherAttendance from "../modals/teacherAttendanceModel.js";
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/config.js';

// Add a new teacher attendance (user-like record)
export const addTeacherAttendance = async (req, res) => {
  try {
    console.log("recieved");
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await TeacherAttendance.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newTeacherAttendance = new TeacherAttendance({ name, email,password, phone  });
    await newTeacherAttendance.save();

    res.status(201).json({
      message: "TeacherAttendance user added successfully",
      teacher: newTeacherAttendance
    });
  } catch (err) {
    console.error("Error adding TeacherAttendance:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all teacher attendance
export const getTeacherAttendance = async (req, res) => {
  try {
    const teachers = await TeacherAttendance.find();
    res.status(200).json(teachers);
  } catch (err) {
    console.error("Error fetching TeacherAttendance:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== Login TeacherAttendance =====
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const isUsersExists = await TeacherAttendance.findOne({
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

