import type { Config } from "../../config";
import type { PendingRepository } from "../../domain/pending/repository";
import type { UserRepository } from "../../domain/user/repository";
import type { EmailVerificationTokenService } from "../../lib/jti";
import {
	InvalidToken,
	NotFoundError,
	TokenExpiredError,
} from "../../shared/errors/errors";
import type { Mailer } from "../../transport/dto/mailer";
import type { EmailVerifyService } from "./emailVerify.types";

export function createEmailVerifyService(
	userRepository: UserRepository,
	tokenService: EmailVerificationTokenService,
	pendingRepository: PendingRepository,
	config: Config,
	mailer: Mailer,
): EmailVerifyService {
	return {
		async sendEmail(data) {
			const pending = await pendingRepository.create({
				email: data.pending.email,
				passwordHash: data.pending.passwordHash,
				expiresAt: new Date(Date.now() + config.jwt.verificationTime),
				verificationJti: "",
			});

			const { token, jti } = tokenService.sign(pending.id);
			await pendingRepository.update(pending.id, {
				verificationJti: jti,
				expiresAt: new Date(),
			});

			const verificationUrl = `${config.corsOrigin}/verify-email?token=${encodeURIComponent(token)}`;

			await mailer.sendMail(
				data.pending.email,
				data.mail.subject,
				mailer.mailConstructor(verificationUrl),
			);
		},
		async verifyEmail(token) {
			const payload = tokenService.verify(token);
			const pendingId = Number(payload.sub);
			if (!Number.isSafeInteger(pendingId) || pendingId <= 0) {
				throw new InvalidToken("verification");
			}
			const pending = await pendingRepository.findById(pendingId);

			if (!pending) throw new NotFoundError("pending");
			if (pending.expiresAt <= new Date())
				throw new TokenExpiredError("Verification");
			if (pending.verificationJti !== payload.jti)
				throw new InvalidToken("verification");

			const user = await userRepository.create({
				email: pending.email,
				passwordHash: pending.passwordHash,
			});

			await pendingRepository.delete(pending.id);
			return { id: user.id, email: user.email };
		},
		async resendVerification(email) {
			const normalizedEmail = email.trim().toLowerCase();
			const pending = await pendingRepository.findByEmail(normalizedEmail);
			if (!pending) return;

			const { token, jti } = tokenService.sign(pending.id);
			await pendingRepository.update(pending.id, {
				verificationJti: jti,
				expiresAt: new Date(Date.now() + config.jwt.verificationTime),
			});

			const verificationUrl = `${config.corsOrigin}/verify-email?token=${encodeURIComponent(token)}`;
			await mailer.sendMail(
				pending.email,
				"Confirm email",
				mailer.mailConstructor(verificationUrl),
			);
		},
	};
}
