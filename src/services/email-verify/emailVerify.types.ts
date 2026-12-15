import type { PublicUser } from "../../domain/user/entity";

export interface SendEmailDeps{
    to: string,
    subject: string,
    html: string
}


export interface EmailVerifyService{
    sendEmail(data: SendEmailDeps): Promise<void>;
    verifyEmail(token: string): Promise<PublicUser>
}