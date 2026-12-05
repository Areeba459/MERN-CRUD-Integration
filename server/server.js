const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGO_URI);
    }
    next();
  } catch (error) {
    console.log("MongoDB Error:", error);
    res.status(500).send("Database connection failed");
  }
});

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("MERN CRUD Backend is Running!");
});

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;