// import { PendingRepository } from "../../domain/pending/repository";
// import { UserRepository } from "../../domain/user/repository";
// import type { EmailVerifyService} from "./emailVerify.types";

// export function createEmailVerifyServices(userRepository: UserRepository, tokenService: EmailVerificationTokenService, pendingRepository: PendingRepository): EmailVerifyService {
//     return {
//         async sendEmail(data){
//             const { token, jti } = tokenService.sign(pending.id);

//             await pendingRepository.update(pending.id, jti);

//             const verificationUrl =
//                 `${config.frontendUrl}/verify-email?token=${encodeURIComponent(token)}`;

//             await emailService.sendEmail(
//                 data.email,
//                 "Підтвердження електронної пошти",
//                 `
//                     <h2>Підтвердіть свою електронну пошту</h2>
//                     <p>Перейдіть за посиланням:</p>
//                     <a href="${verificationUrl}">Підтвердити email</a>
//                 `
//             );
//         }
//     }
// }