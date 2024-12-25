require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const mongoose = require("mongoose");
const { submitForm } = require("./src/controllers/formController");
const { registerUser, loginUser } = require("./src/controllers/authController");
const { errorHandler } = require("./src/utils/errorHandler");
const authMiddleware = require("./src/middlewares/authMiddleware");

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication Routes
app.post("/auth/register", registerUser);
app.post("/auth/login", loginUser);

// Form Submission Route
app.post("/submit", authMiddleware, submitForm);

// Root Route
app.get("/", (req, res) => {
  res.send("Welcome To Aliyan Rehman Pro Developer - Fyp Backend Server");
});

// Handle unknown routes
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler
app.use(errorHandler);

// Create and start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});