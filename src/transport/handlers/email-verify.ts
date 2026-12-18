import type { RequestHandler } from "express";
import type { NoParams } from "../dto/common";
import type { AuthUserResponse } from "../dto/auth/response";
import type { EmailVerifyService } from "../../services/email-verify/emailVerify.types";

export interface EmailVerifyHandler {
	verifyEmail: RequestHandler<NoParams, AuthUserResponse, { token: string }>;
	resendVerification: RequestHandler<
		NoParams,
		AuthUserResponse,
		{ email: string }
	>;
}

export function createEmailVerifyHandler(
	emailVerifyService: EmailVerifyService,
): EmailVerifyHandler {
	return {
		async verifyEmail(req, res) {
			const { token } = req.body;
			const user = await emailVerifyService.verifyEmail(token);
			res.status(200).json(user);
		},
		async resendVerification(req, res) {
			await emailVerifyService.resendVerification(req.body.email);
			res.status(200).json();
		},
	};
}
