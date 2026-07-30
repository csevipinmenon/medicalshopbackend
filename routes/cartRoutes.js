const express = require("express");
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect); // all cart routes require login

router.get("/", getCart);
router.post("/", addToCart);
router.put("/:medicineId", updateCartItem);
router.delete("/:medicineId", removeFromCart);
router.delete("/", clearCart);

module.exports = router;
