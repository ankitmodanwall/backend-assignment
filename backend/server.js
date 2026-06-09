const taskRoutes = require("./routes/taskRoutes");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const sequelize = require("./config/db");

// Models
require("./models/User");

// Routes
const authRoutes = require("./routes/authRoutes");

// Middleware
const auth = require("./middleware/auth");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Backend API Running");
});

// Auth Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
// Protected Route
app.get("/api/profile", auth, (req, res) => {
  res.json({
    message: "Protected Route",
    user: req.user,
  });
});

// Database Connection
sequelize
  .authenticate()
  .then(async () => {
    console.log("MySQL Connected Successfully");

    await sequelize.sync();

    console.log("Database Synced");

    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.error("Database Connection Error:", err);
  });