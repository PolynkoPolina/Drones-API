import { type RequestHandler, Router } from "express";
import type { AuthHandlers } from "../handlers/auth";
import { validate } from "../middlewares/validate";
import { registerSchema, loginSchema, verifyEmailSchema } from "../dto/auth/request";
import type { EmailVerifyHandler } from "../handlers/email-verify";

export function createAuthRouter(
	handler: AuthHandlers,
	requireAuth: RequestHandler,
	emailVerifyHandler: EmailVerifyHandler,
) {
	const router = Router();
	router.post(
		"/register",
		validate({ body: registerSchema }),
		handler.register,
	);
	router.post("/login", validate({ body: loginSchema }), handler.login);
	router.post("/refresh", handler.refresh);
	router.get("/me", requireAuth, handler.me);
	router.post("/logout", handler.logout);
	router.post(
		"/verify-email",
		validate({ body: verifyEmailSchema }),
		emailVerifyHandler.verifyEmail,
	);
	router.post("/resend-verification", emailVerifyHandler.resendVerification);
	return router;
}
