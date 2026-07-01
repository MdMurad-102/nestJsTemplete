/**
 * Transport-agnostic mail contract. Implement `MailTransport` for a concrete
 * delivery channel (SMTP via nodemailer, AWS SES, Postmark, SendGrid, …) and
 * bind it to `MAIL_TRANSPORT` in `mail.module.ts`. Application code depends on
 * `MailService` only and never on the concrete transport.
 */

export interface SendMailOptions {
  to: string | string[];
  subject: string;
  /** Plain-text body. At least one of `text` / `html` should be provided. */
  text?: string;
  /** HTML body. */
  html?: string;
  cc?: string | string[];
  bcc?: string | string[];
  from?: string;
}

export interface SendMailResult {
  /** Provider message id, when the transport returns one. */
  messageId: string;
  accepted: string[];
}

export interface MailTransport {
  send(options: SendMailOptions): Promise<SendMailResult>;
}

/** DI token used to inject the active `MailTransport` implementation. */
export const MAIL_TRANSPORT = Symbol('MAIL_TRANSPORT');
