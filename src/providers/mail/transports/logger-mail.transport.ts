import { Injectable, Logger } from '@nestjs/common';
import {
  MailTransport,
  SendMailOptions,
  SendMailResult,
} from '../mail.interface';

/**
 * Default, dependency-free transport that logs the message instead of
 * delivering it. Suitable for local development and tests. Swap it for a real
 * transport (e.g. nodemailer/SES) by rebinding `MAIL_TRANSPORT` in
 * `MailModule` for staging/production.
 */
@Injectable()
export class LoggerMailTransport implements MailTransport {
  private readonly logger = new Logger(LoggerMailTransport.name);

  async send(options: SendMailOptions): Promise<SendMailResult> {
    const recipients = ([] as string[]).concat(options.to);
    this.logger.log(
      `[DEV MAIL] to=${recipients.join(', ')} subject="${options.subject}"`,
    );

    return {
      messageId: `dev-${recipients.join('-')}-${options.subject}`,
      accepted: recipients,
    };
  }
}
