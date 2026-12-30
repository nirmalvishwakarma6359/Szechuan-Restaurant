const mongoose = require("mongoose");

const Booking = new mongoose.Schema(
    {
        name: { type: String, required: true },
        number: { type: String, required: true },
        date: { type: String, required: true },
        time: { type: String, required: true },
        guests: { type: String, required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Booking", Booking);