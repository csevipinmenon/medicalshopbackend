const Cart = require("../models/Cart");
const Medicine = require("../models/Medicine");

// @desc    Get logged-in user's cart
// @route   GET /api/cart
const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate("items.medicine");
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch cart", error: error.message });
  }
};

// @desc    Add medicine to cart (or increase quantity)
// @route   POST /api/cart
const addToCart = async (req, res) => {
  try {
    const { medicineId, quantity = 1 } = req.body;

    const medicine = await Medicine.findById(medicineId);
    if (!medicine) return res.status(404).json({ message: "Medicine not found" });
    if (medicine.stock < quantity) {
      return res.status(400).json({ message: "Not enough stock available" });
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const existingItem = cart.items.find((item) => item.medicine.toString() === medicineId);
    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.items.push({ medicine: medicineId, quantity });
    }

    await cart.save();
    const populated = await cart.populate("items.medicine");
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: "Failed to add to cart", error: error.message });
  }
};

// @desc    Update quantity of a cart item
// @route   PUT /api/cart/:medicineId
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.medicine.toString() === req.params.medicineId);
    if (!item) return res.status(404).json({ message: "Item not found in cart" });

    if (quantity <= 0) {
      cart.items = cart.items.filter((i) => i.medicine.toString() !== req.params.medicineId);
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    const populated = await cart.populate("items.medicine");
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update cart", error: error.message });
  }
};

// @desc    Remove an item from cart
// @route   DELETE /api/cart/:medicineId
const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.medicine.toString() !== req.params.medicineId);
    await cart.save();
    const populated = await cart.populate("items.medicine");
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: "Failed to remove item", error: error.message });
  }
};

// @desc    Clear the entire cart
// @route   DELETE /api/cart
const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    res.json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: "Failed to clear cart", error: error.message });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };
