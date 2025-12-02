import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
  genSalt: jest.fn(),
}));

const mockUsersService = {
  create: jest.fn(),
  findOneByEmail: jest.fn(),
};
const mockJwtService = {
  sign: jest.fn(),
};

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: mockUsersService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  describe('signUp', () => {
    it('should successfully register a user', async () => {
      const dto = {
        email: 'test@test.com',
        name: 'Test',
        password: 'password',
      };

      mockUsersService.findOneByEmail.mockResolvedValue(null); // User does not exist
      mockUsersService.create.mockResolvedValue({ ...dto, id: '1' });
      mockJwtService.sign.mockReturnValue('token');

      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed_password');
      (bcrypt.genSalt as jest.Mock).mockResolvedValue('salt');

      const result = await service.signUp(dto);

      expect(result).toHaveProperty('access_token');
      expect(mockUsersService.create).toHaveBeenCalledWith({
        ...dto,
        password: 'hashed_password',
      });
      expect(bcrypt.hash).toHaveBeenCalled();
    });

    it('should throw ConflictException if email exists', async () => {
      mockUsersService.findOneByEmail.mockResolvedValue({ id: '1' }); // User exists

      await expect(
        service.signUp({ email: 'test@test.com', name: 'T', password: 'p' }),
      ).rejects.toThrow(ConflictException);
      expect(mockUsersService.create).not.toHaveBeenCalled();
    });
  });

  describe('signIn', () => {
    it('should return token for valid credentials', async () => {
      const user = { email: 'test@test.com', password: 'hashed_password' };
      mockUsersService.findOneByEmail.mockResolvedValue(user);
      mockJwtService.sign.mockReturnValue('token');

      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await service.signIn({
        email: 'test@test.com',
        password: 'pass',
      });
      expect(result).toHaveProperty('access_token');
      expect(mockUsersService.findOneByEmail).toHaveBeenCalledWith(
        'test@test.com',
      );
      expect(bcrypt.compare).toHaveBeenCalledWith('pass', 'hashed_password');
    });

    it('should throw UnauthorizedException for invalid password', async () => {
      const user = { email: 'test@test.com', password: 'hashed_password' };
      mockUsersService.findOneByEmail.mockResolvedValue(user);

      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(
        service.signIn({ email: 't', password: 'p' }),
      ).rejects.toThrow(UnauthorizedException);
      expect(mockJwtService.sign).not.toHaveBeenCalled();
    });

    it('should throw UnauthorizedException if user is not found', async () => {
      mockUsersService.findOneByEmail.mockResolvedValue(null); // No user found

      await expect(
        service.signIn({ email: 't', password: 'p' }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
