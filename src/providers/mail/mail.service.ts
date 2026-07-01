import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  MAIL_TRANSPORT,
  MailTransport,
  SendMailOptions,
  SendMailResult,
} from './mail.interface';

/**
 * Application-facing mail API. Holds higher-level concerns (default sender,
 * logging, future retries/templating) and delegates delivery to whatever
 * `MailTransport` is bound. Inject this — never the transport directly.
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly defaultFrom =
    process.env.MAIL_FROM ?? 'no-reply@nest-template.dev';

  constructor(
    @Inject(MAIL_TRANSPORT) private readonly transport: MailTransport,
  ) {}

  async send(options: SendMailOptions): Promise<SendMailResult> {
    const result = await this.transport.send({
      from: this.defaultFrom,
      ...options,
    });
    this.logger.debug(`Mail dispatched (messageId=${result.messageId})`);
    return result;
  }

  /** Example of a typed, named template helper built on top of `send`. */
  async sendWelcome(to: string, name?: string): Promise<SendMailResult> {
    return this.send({
      to,
      subject: 'Welcome to NestJS API Template',
      text: `Hi ${name ?? 'there'}, your account is ready.`,
      html: `<p>Hi ${name ?? 'there'}, your account is ready.</p>`,
    });
  }
}
