const express = require("express");
const { getDashboardStats, getAllUsers } = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, adminOnly); // all admin routes require login + admin role

router.get("/stats", getDashboardStats);
router.get("/users", getAllUsers);

module.exports = router;
