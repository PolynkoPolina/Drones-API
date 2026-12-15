import nodemailer from 'nodemailer';
import { CONFIG } from '../../config';

const transporter = nodemailer.createTransport({
  service: "gmail",
  // host: CONFIG.host,
  // port: CONFIG.port,
  // secure: false, 
  auth: {
    user: CONFIG.emailAppUser,
    pass: CONFIG.emailAppPassword 
  },
});

export async function sendEmail(to: string, subject: string, htmlContent: string): Promise<void> {
  try {
    const info = await transporter.sendMail({
      from: `Drones <${CONFIG.emailAppUser}>`, 
      to: to,
      subject: subject,
      html: htmlContent,
    });

    console.log('Лист успішно був відправлений. ID:', info.messageId);
  } catch (error) {
    throw new Error(`Помилка у відправці листа: ${error}`);
  }
}


