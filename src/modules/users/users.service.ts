import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PaginatedDto } from '../../common/dto/paginated.dto';
import { PrismaService } from '../../providers/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { QueryUsersDto } from './dto/query-users.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateUserDto): Promise<UserEntity> {
    // A duplicate email surfaces as Prisma P2002 → 409 via the global filter.
    const user = await this.prisma.user.create({ data: dto });
    return new UserEntity(user);
  }

  async findAll(query: QueryUsersDto): Promise<PaginatedDto<UserEntity>> {
    const { skip, limit, page, sortBy, sortOrder, search } = query;

    const where: Prisma.UserWhereInput = search
      ? {
          OR: [
            { email: { contains: search, mode: 'insensitive' } },
            { name: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const orderBy: Prisma.UserOrderByWithRelationInput = {
      [sortBy ?? 'createdAt']: sortOrder,
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({ where, orderBy, skip, take: limit }),
      this.prisma.user.count({ where }),
    ]);

    return PaginatedDto.create(
      items.map((item) => new UserEntity(item)),
      total,
      page,
      limit,
    );
  }

  async findOne(id: string): Promise<UserEntity> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return new UserEntity(user);
  }

  async update(id: string, dto: UpdateUserDto): Promise<UserEntity> {
    await this.findOne(id);
    const user = await this.prisma.user.update({ where: { id }, data: dto });
    return new UserEntity(user);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.prisma.user.delete({ where: { id } });
  }
}
