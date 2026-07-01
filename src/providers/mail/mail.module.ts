import { Module } from '@nestjs/common';
import { MAIL_TRANSPORT } from './mail.interface';
import { MailService } from './mail.service';
import { LoggerMailTransport } from './transports/logger-mail.transport';

/**
 * Binds the active mail transport behind the `MAIL_TRANSPORT` token. To use a
 * real provider, replace `LoggerMailTransport` with an SMTP/SES implementation
 * (optionally via `useFactory` to select per `NODE_ENV`).
 */
@Module({
  providers: [
    MailService,
    {
      provide: MAIL_TRANSPORT,
      useClass: LoggerMailTransport,
    },
  ],
  exports: [MailService],
})
export class MailModule {}
