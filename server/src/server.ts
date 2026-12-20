import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(express.json());

// Test route
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to My Task Flow API!",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
