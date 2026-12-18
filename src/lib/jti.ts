import jwt, { type JwtPayload } from "jsonwebtoken";
import { randomUUID, type UUID } from "node:crypto";
import type { Config } from "../config";
import { InvalidToken, TokenExpiredError } from "../shared/errors/errors";

interface EmailVerificationPayload extends JwtPayload {
	type: "email-verification";
	jti: string;
}

export interface EmailVerificationTokenService {
	sign(pendingId: number): { token: string; jti: UUID };
	verify(token: string): EmailVerificationPayload;
}

export function createEmailVerificationTokenService(
	secret: string,
	config: Config,
): EmailVerificationTokenService {
	return {
		sign(pendingId) {
			const jti = randomUUID();
			const token = jwt.sign({ type: "email-verification" }, secret, {
				algorithm: "HS256",
				subject: String(pendingId),
				expiresIn: Math.floor(config.jwt.verificationTime / 1000),
				jwtid: jti,
			});
			return { token: token, jti: jti };
		},

		verify(token) {
			let payload: string | JwtPayload;
			try {
				payload = jwt.verify(token, secret, {
					algorithms: ["HS256"],
				});
			} catch (error) {
				if (error instanceof jwt.TokenExpiredError) {
					throw new TokenExpiredError("Verification");
			    }

				throw new InvalidToken("verification");
			}
			if (
				typeof payload === "string" ||
				payload.type !== "email-verification" ||
				typeof payload.sub !== "string" ||
				typeof payload.jti !== "string"
			) {
				throw new InvalidToken("verification");
			}
			return payload as EmailVerificationPayload;
		},
	};
}
