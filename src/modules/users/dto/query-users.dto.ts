import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';

/**
 * Query params for listing users: inherits pagination/sorting and adds a
 * free-text search filter.
 */
export class QueryUsersDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Case-insensitive search on email/name' })
  @IsString()
  @IsOptional()
  search?: string;
}
