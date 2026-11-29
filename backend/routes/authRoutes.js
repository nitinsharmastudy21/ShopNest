
const express = require("express");
const router = express.Router();

const {
  registerUser,
  registerAdmin,
  loginUser,
  getUsers,
  updateProfile,
} = require("../controllers/authController.js");

const { protect } = require("../middleware/authMiddleware.js");
const { admin } = require("../middleware/adminMiddleware.js");

// Register User
router.post("/register", registerUser);
router.post("/admin-register", registerAdmin);

// Login User
router.post("/login", loginUser);

router.put("/profile", protect, updateProfile);

// Get All Users
router.get("/users", protect, admin, getUsers);

module.exports = router;
