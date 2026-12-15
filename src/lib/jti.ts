import jwt, { type JwtPayload } from "jsonwebtoken";
import { randomUUID } from "node:crypto";
import type { Config } from "../config";
import { InvalidToken } from "../shared/errors/errors";

interface EmailVerificationPayload extends JwtPayload {
	purpose: "email-verification";
	jti: string;
}

export function createEmailVerificationTokenService(
	secret: string,
	config: Config,
) {
	return {
		sign(pendingRegistrationId: string) {
			const jti = randomUUID();
			const token = jwt.sign(
				{
					purpose: "email-verification",
					jti,
				},
				secret,
				{
					algorithm: "HS256",
					subject: pendingRegistrationId,
					expiresIn: config.jwt.verificationTime,
				},
			);
			return { token, jti };
		},
		verify(token: string): EmailVerificationPayload {
			const payload = jwt.verify(token, secret, {
				algorithms: ["HS256"],
			});
			if (
				typeof payload === "string" ||
				payload.purpose !== "email-verification" ||
				typeof payload.sub !== "string" ||
				typeof payload.jti !== "string"
			) {
				throw new InvalidToken("verification");
			}

			return payload as EmailVerificationPayload;
		},
	};
}