import "dotenv/config"
import {z} from "zod"


const envSchema=z.object({
    NODE_ENV:z.enum(["development","production"]).default("development"),
    PORT:z.string().transform(Number),
    DATABASE_URL:z.url()
})

export const env = envSchema.parse(process.env)
