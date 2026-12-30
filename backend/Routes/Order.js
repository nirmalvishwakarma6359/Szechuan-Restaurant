const express = require("express");
const router = express.Router();
const Order = require("../Model/Order");
const { authenticateToken } = require("./Authentication");

const PRICES = {
    "Manchow Soup": 100, "Manchurian Dry": 120, "Panner Chilli Dry": 250,
    "Panner Tufani": 250, "Panner Masala": 270, "Paneer Bhurji": 200,
    "Masala Dosa": 100, "Jinni Roll": 190, "Classic Tanduri": 280,
    "Chicken Masala": 180, "Chicken Toofani": 300, "Chicken Tandoori": 400,
    "Fish Fry": 150, "Fish Curry": 300, "Fish Tikka": 450,
};

// show my orders
router.get("/", authenticateToken, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.userId });
        res.json({ orders });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});

// save a new order
router.post("/", authenticateToken, async (req, res) => {
    try {
        const items = [];
        let total = 0;

        for (const { name, quantity } of req.body.items) {
            const price = PRICES[name];

            if (!price || !Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({ message: "Invalid cart" });
            }

            items.push({ name, price, quantity });
            total += price * quantity;
        }

        if (items.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        await Order.create({ userId: req.user.userId, items, total });
        res.status(201).json({ message: "Order placed!" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;