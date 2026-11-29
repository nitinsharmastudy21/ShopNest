const User = require("../model/User.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// Register User
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    if (user) {
      return res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    }

    return res.status(400).json({
      message: "Invalid user data",
    });
  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Login User

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

//Logout User

const getUsers = async (req, res) => {
    try{
        const users = await User.find({}).select('-password');
        res.json(users);
    }catch(error){
        res.status(500).json({message: 'Server error'});
    }
};

const updateProfile = async (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  const email =
    typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";

  if (!name || name.length > 80) {
    return res.status(400).json({ message: "Name must be between 1 and 80 characters." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }

  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    user.name = name;
    user.email = email;
    await user.save();

    return res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
      createdAt: user.createdAt,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "That email address is already in use." });
    }
    console.error("Profile update error:", error);
    return res.status(500).json({ message: "Could not update profile." });
  }
};

const registerAdmin = async (req, res) => {
  const { name, email, password, inviteCode } = req.body;
  const normalizedName = typeof name === "string" ? name.trim() : "";
  const normalizedEmail =
    typeof email === "string" ? email.trim().toLowerCase() : "";
  const configuredCode = process.env.ADMIN_SIGNUP_CODE;

  if (!configuredCode) {
    return res.status(503).json({
      message: "Admin signup is not configured. Set ADMIN_SIGNUP_CODE on the server.",
    });
  }
  if (
    typeof inviteCode !== "string" ||
    Buffer.byteLength(inviteCode) !== Buffer.byteLength(configuredCode) ||
    !crypto.timingSafeEqual(Buffer.from(inviteCode), Buffer.from(configuredCode))
  ) {
    return res.status(403).json({ message: "Invalid admin invite code." });
  }
  if (!normalizedName || normalizedName.length > 80) {
    return res.status(400).json({ message: "Name must be between 1 and 80 characters." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  if (typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ message: "Password must be at least 8 characters." });
  }

  try {
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "An account with that email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: hashedPassword,
      role: "admin",
    });

    return res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "An account with that email already exists." });
    }
    console.error("Admin registration error:", error);
    return res.status(500).json({ message: "Could not create admin account." });
  }
};

module.exports = {
  registerUser,
  registerAdmin,
  loginUser,
  getUsers,
  updateProfile,
};
