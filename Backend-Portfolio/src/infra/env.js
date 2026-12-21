import { z } from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().int().positive(),
    DB_HOST: z.string().min(1),
    DB_USER: z.string().min(1),
    DB_PASSWORD: z.string().min(1),
    DB_NAME: z.string().min(1),
    REDIS_URL: z.string().url().min(1),
    NODE_ENV: z.enum(["development", "production"]).min(1),
    RESEND_API_KEY: z.string().min(1),
    JWTKEY: z.string().min(32),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
    console.error("Variable d'environnement invalides:", z.flattenError(result.error).fieldErrors);
    process.exit(1);
}

export const env = result.data;