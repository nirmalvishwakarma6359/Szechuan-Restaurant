require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Routes
app.use(express.static("public"));
app.use("/booking", require("./Routes/Booking")); // adjust to your file path
app.use("/order", require("./Routes/Order"));
app.use("/auth", require("./Routes/Authentication"));

// Main route
app.get("/", (req, res) => {
  res.send("Main Side");
});

// Connect to the database first, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected!");
    app.listen(port, () => {
      console.log(`Server Live on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB Connection Failed:", err.message);
  });