import dotenv from "dotenv";
import { z } from "zod";
import ip from "ip";

dotenv.config();

const envSchema = z.object({
  PORT: z.string(),
  JWT_SECRET: z.string(),
  NODE_ENV: z.enum(["development", "production"])
});

export const env = { ...envSchema.parse(process.env), ip: ip.address() };