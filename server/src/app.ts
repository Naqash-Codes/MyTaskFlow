import express from "express"

const app = express()

app.use(express.json())

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to My Task Flow API!",
  });
});

export default app;