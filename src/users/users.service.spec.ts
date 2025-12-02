// server/src/users/users.service.spec.ts

import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';
import { mockPrismaService } from '../../test/setup';

jest.mock('src/prisma/prisma.service', () => {
  return {
    PrismaService: jest.fn(() => mockPrismaService),
  };
});

describe('UsersService', () => {
  let userService: UsersService;
  let prismaService: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService, PrismaService],
    }).compile();

    userService = module.get<UsersService>(UsersService);
    prismaService = mockPrismaService;
  });

  it('should be defined', () => {
    expect(userService).toBeDefined();
  });

  describe('findOneByEmail', () => {
    it('should find a user by email', async () => {
      const mockUser = {
        id: '1',
        email: 'test@example.com',
        name: 'Test',
        password: 'hashed',
      };
      mockPrismaService.user.findUnique.mockResolvedValue(mockUser);

      const result = await userService.findOneByEmail('test@example.com');
      expect(result).toEqual(mockUser);
      expect(prismaService.user.findUnique).toHaveBeenCalledWith({
        where: { email: 'test@example.com' },
      });
    });
  });

  describe('create', () => {
    it('should successfully create a user', async () => {
      const createDto = {
        email: 'new@user.com',
        name: 'New User',
        password: 'plainpassword',
      };
      const mockCreatedUser = { ...createDto, id: '2' };
      mockPrismaService.user.create.mockResolvedValue(mockCreatedUser);

      const result = await userService.create(createDto);
      expect(result).toEqual(mockCreatedUser);
      expect(prismaService.user.create).toHaveBeenCalledWith({
        data: createDto,
      });
    });
  });
});
