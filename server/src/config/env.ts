import { z } from "zod"

const envSchema = z.object({
  PORT: z.coerce.number().default(5000),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  MONGODB_URI: z.string().url()
})

const parsedEnv = envSchema.safeParse(process.env)

if(!parsedEnv.success) {
  console.error("Invalid environment variables: ", parsedEnv.error.issues)
  process.exit(1)
}

export const env = parsedEnv.data