import "dotenv/config";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/database.js";

const PORT = env.PORT;

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    })
  } catch (error) {
    console.error("Failed to start server: ", error)
    process.exit(1)
  }
}

startServer();