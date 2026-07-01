import { Global, Module } from '@nestjs/common';
import { MailModule } from './mail/mail.module';
import { PrismaModule } from './prisma/prisma.module';

/**
 * Single global aggregation point for cross-cutting infrastructure providers
 * (database, mail, and anything added later: cache, object storage, queue,
 * etc.). Imported once in `AppModule`; everything it re-exports is then
 * injectable application-wide without per-feature imports.
 */
@Global()
@Module({
  imports: [PrismaModule, MailModule],
  exports: [PrismaModule, MailModule],
})
export class ProvidersModule {}
