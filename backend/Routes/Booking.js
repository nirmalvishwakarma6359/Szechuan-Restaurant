const express = require("express");
const router = express.Router();
const Booking = require("../Model/Booking");

// GET /booking
router.get("/", async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /booking
router.post("/", async (req, res) => {
    const { name, number, date, time, guests } = req.body;

    try {
        // Check if this slot is already booked
        const TIME_DATE = await Booking.findOne({ date, time });

        if (TIME_DATE) {
            return res.status(409).json({ message: "The Time Selected Is Already Booked. Please Choose Another Time." });
        }

        //  save
        const newBooking = await Booking.create({ name, number, date, time, guests });
        res.status(201).json(newBooking);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ date: 1, time: 1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;