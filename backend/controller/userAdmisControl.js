
import UserAmis from '../modals/userAdmisModel.js'
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/config.js';


// ✅ Register user controller
export const registerUserAdmis = async (req, res) => {
  try {
    const { email, username, password, phone } = req.body;

    // 1. Validate inputs
    if (!email || !username || !password || !phone) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // 2. Check if user already exists (safe .toLowerCase())
    const isUserAmisExists = await UserAmis.findOne({
      $or: [
        { email: email.toLowerCase() },
        { username: username.toLowerCase() }
      ]
    });

    if (isUserAmisExists) {
      return res.status(400).json({ error: "Email or username already exists" });
    }

    // 3. Create new user
    const userInfo = new UserAmis({
      email: email.toLowerCase(),
      username: username.toLowerCase(),
      password: password,
      phone: phone
    });

    await userInfo.save();

    // Don’t return password
    userInfo.password = undefined;

    return res.status(201).json({
      message: "User registered successfully",
      user: userInfo
    });

  } catch (error) {
    console.error("Error at registerUserAdmis:", error.message);
    return res.status(500).json({ error: "Something went wrong: " + error.message });
  }
};





export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const isUsersExists = await UserAmis.findOne({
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






export const getAllUsers = async (_req, res) => {
  try {
    const users = await UserAmis.find().select('-password');
    res.status(200).json(users);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const updateUserAdmis = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, phone, password } = req.body;

    // If password is being changed, use .save() to trigger pre('save') hashing
    if (password) {
      const doc = await UserAmis.findById(id).select('+password');
      if (!doc) return res.status(404).json({ error: 'User not found' });
      if (username !== undefined) doc.username = username.toLowerCase();
      if (email !== undefined) doc.email = email.toLowerCase();
      if (phone !== undefined) doc.phone = phone;
      doc.password = password; // will be hashed by pre('save')
      await doc.save();
      doc.password = undefined;
      return res.status(200).json({ message: 'Updated', user: doc });
    }

    // No password change: use findByIdAndUpdate with validators
    const updated = await UserAmis.findByIdAndUpdate(
      id,
      {
        ...(username !== undefined ? { username: username.toLowerCase() } : {}),
        ...(email !== undefined ? { email: email.toLowerCase() } : {}),
        ...(phone !== undefined ? { phone } : {}),
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updated) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ message: 'Updated', user: updated });
  } catch (e) {
    if (e.code === 11000) {
      return res.status(400).json({ error: 'Email/username/phone already exists' });
    }
    res.status(500).json({ error: e.message });
  }
};

export const deleteUserAdmis = async (req, res) => {
  try {
    const { id } = req.params;
    const del = await UserAmis.findByIdAndDelete(id);
    if (!del) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ message: 'Deleted' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};




