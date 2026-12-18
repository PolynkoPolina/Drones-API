import nodemailer from "nodemailer";
import { CONFIG } from "../../config";

const transporter = nodemailer.createTransport({
	service: "gmail",
	auth: {
		user: CONFIG.emailAppUser,
		pass: CONFIG.emailAppPassword,
	},
});

export interface Mailer {
	sendMail(to: string, subject: string, htmlContent: string): Promise<void>;
	mailConstructor(url: string): string;
}

export function createMailer(): Mailer {
	return {
		async sendMail(
			to: string,
			subject: string,
			htmlContent: string,
		): Promise<void> {
			try {
				const info = await transporter.sendMail({
					from: `Drones <${CONFIG.emailAppUser}>`,
					to: to,
					subject: subject,
					html: htmlContent,
				});

				console.log("Лист успішно був відправлений. ID:", info.messageId);
			} catch (error) {
				throw new Error(`Помилка у відправці листа: ${error}`);
			}
		},
		mailConstructor(url: string) {
			return `
        <h2>Підтвердіть свою електронну пошту</h2>
        <p>Перейдіть за посиланням:</p>
        <a href="${url}">Підтвердити email</a>
      `;
		},
	};
}
