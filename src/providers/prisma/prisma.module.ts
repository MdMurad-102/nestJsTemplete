import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * Owns the database client. Exported (not declared `@Global` here) and
 * re-exported through `ProvidersModule`, which is the single global entry
 * point for cross-cutting infrastructure providers.
 */
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
