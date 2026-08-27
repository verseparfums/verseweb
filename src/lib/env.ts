import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().optional(),
  DIRECT_URL: z.string().optional(),
  NEXT_PUBLIC_BASE_URL: z.string().url().default("http://localhost:3000"),
  AUTH_SECRET: z.string().min(16).default("change-me-super-long-random-secret"),
  OWNER_EMAIL: z.string().email().default("owner@verseparfums.com"),
  OWNER_PASSWORD_HASH: z.string().optional(),
  OWNER_PASSWORD: z.string().optional(),
  OWNER_TOTP_CODE: z.string().optional(),
  WHATSAPP_LINK: z.string().url().default("https://wa.me/message/AH4G43DIN7KCM1"),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  SUPABASE_STORAGE_BUCKET: z.string().default("product-images"),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  DATABASE_URL: process.env.DATABASE_URL,
  DIRECT_URL: process.env.DIRECT_URL,
  NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
  AUTH_SECRET: process.env.AUTH_SECRET,
  OWNER_EMAIL: process.env.OWNER_EMAIL,
  OWNER_PASSWORD_HASH: process.env.OWNER_PASSWORD_HASH,
  OWNER_PASSWORD: process.env.OWNER_PASSWORD,
  OWNER_TOTP_CODE: process.env.OWNER_TOTP_CODE,
  WHATSAPP_LINK: process.env.WHATSAPP_LINK,
  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  SUPABASE_STORAGE_BUCKET: process.env.SUPABASE_STORAGE_BUCKET,
});

export const isDatabaseConfigured = Boolean(env.DATABASE_URL && env.DIRECT_URL);
