import { ApiProperty } from '@nestjs/swagger';

export class PaginationMeta {
  @ApiProperty()
  total!: number;

  @ApiProperty()
  page!: number;

  @ApiProperty()
  limit!: number;

  @ApiProperty()
  totalPages!: number;

  @ApiProperty()
  hasNextPage!: boolean;

  @ApiProperty()
  hasPreviousPage!: boolean;
}

/**
 * Standard envelope for paginated list responses. Build with the static
 * `create` helper so the meta is computed consistently everywhere.
 */
export class PaginatedDto<T> {
  data!: T[];

  @ApiProperty({ type: PaginationMeta })
  meta!: PaginationMeta;

  static create<T>(
    data: T[],
    total: number,
    page: number,
    limit: number,
  ): PaginatedDto<T> {
    const totalPages = limit > 0 ? Math.ceil(total / limit) : 0;
    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }
}
