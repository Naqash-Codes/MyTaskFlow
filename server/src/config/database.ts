import mongoose from "mongoose";
import { env } from "./env.js"

export const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI)

    console.log("MongoDB connected Successfully!")
  } catch (error) {
    console.log("MongoDB connection Failed!, ", error)
    process.exit(1)
  }
}