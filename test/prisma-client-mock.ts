export class PrismaClient {
  $connect = jest.fn();
  $disconnect = jest.fn();
  user = {
    findUnique: jest.fn(),
    create: jest.fn(),
    findFirst: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findMany: jest.fn(),
  };
}

export const Prisma = {
  SortOrder: {
    asc: 'asc',
    desc: 'desc',
  },
};

export const User = {};
