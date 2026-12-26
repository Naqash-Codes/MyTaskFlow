const PORT = Number(process.env.PORT) || 5000
const NODE_ENV = process.env.NODE_ENV || "development"
const MONGODB_URI = process.env.MONGODB_URI 

export const env = {
  PORT,
  NODE_ENV,
  MONGODB_URI
}