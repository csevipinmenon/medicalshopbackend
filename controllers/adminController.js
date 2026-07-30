const User = require("../models/User");
const Medicine = require("../models/Medicine");
const Order = require("../models/Order");

// @desc    Get dashboard summary stats (admin only)
// @route   GET /api/admin/stats
const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalMedicines, totalOrders, orders, lowStock] = await Promise.all([
      User.countDocuments({ role: "user" }),
      Medicine.countDocuments(),
      Order.countDocuments(),
      Order.find(),
      Medicine.find({ stock: { $lte: 10 } }).select("name stock"),
    ]);

    const totalRevenue = orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const pendingOrders = orders.filter((o) => o.status === "Pending").length;

    res.json({
      totalUsers,
      totalMedicines,
      totalOrders,
      totalRevenue,
      pendingOrders,
      lowStock,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch stats", error: error.message });
  }
};

// @desc    Get all users (admin only)
// @route   GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error: error.message });
  }
};

module.exports = { getDashboardStats, getAllUsers };
