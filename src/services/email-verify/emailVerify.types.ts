import type { PublicUser } from "../../domain/user/entity";

export interface SendEmailDeps {
	pending: {
		email: string;
		passwordHash: string;
		name: string
	};
	mail: {
		to: string;
		subject: string;
	};
}

export interface EmailVerifyService {
	sendEmail(data: SendEmailDeps): Promise<void>;
	verifyEmail(token: string): Promise<PublicUser>;
	resendVerification(email: string): Promise<void>;
}
