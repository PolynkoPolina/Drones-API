import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email().max(254));

export const registerSchema = z.object({
	email: email,
	password: z.string().min(8).max(128),
	name: z.string().min(2).max(128),
});
export type RegisterRequest = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
	email: email,
	password: z.string().min(1).max(128),
});
export type LoginRequest = z.infer<typeof loginSchema>;

export const verifyEmailSchema = z.object({
	token: z.string().min(1)
})
export type verifyEmailRequest = z.infer<typeof verifyEmailSchema>