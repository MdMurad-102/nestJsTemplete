import { NotFoundException } from '@nestjs/common';
import type { TestingModule } from '@nestjs/testing';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../../providers/prisma/prisma.service';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let prisma: {
    user: {
      create: jest.Mock;
      findMany: jest.Mock;
      count: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
    $transaction: jest.Mock;
  };

  const user = {
    id: 'ckuid123',
    email: 'jane@example.com',
    name: 'Jane',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    prisma = {
      user: {
        create: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
      $transaction: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get(UsersService);
  });

  it('creates a user', async () => {
    prisma.user.create.mockResolvedValue(user);
    await expect(service.create({ email: user.email })).resolves.toMatchObject({
      email: user.email,
    });
    expect(prisma.user.create).toHaveBeenCalledWith({
      data: { email: user.email },
    });
  });

  it('returns paginated users with computed meta', async () => {
    prisma.$transaction.mockResolvedValue([[user], 1]);
    const result = await service.findAll({
      page: 1,
      limit: 20,
      sortOrder: 'desc',
      skip: 0,
    } as never);

    expect(result.data).toHaveLength(1);
    expect(result.meta).toMatchObject({ total: 1, totalPages: 1, page: 1 });
  });

  it('throws NotFound when a user is missing', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    await expect(service.findOne('missing')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
