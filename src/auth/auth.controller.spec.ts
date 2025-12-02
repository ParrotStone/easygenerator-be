import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

const mockAuthService = {
  signUp: jest.fn(),
  signIn: jest.fn(),
};

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should register a user', async () => {
    const dto = { email: 'test@test.com', name: 'Test', password: 'pass' };
    mockAuthService.signUp.mockResolvedValue({ access_token: '123' });

    expect(await controller.signup(dto)).toEqual({ access_token: '123' });
    expect(mockAuthService.signUp).toHaveBeenCalledWith(dto);
  });

  it('should sign in a user', async () => {
    const dto = { email: 'test@test.com', password: 'pass' };
    mockAuthService.signIn.mockResolvedValue({ access_token: '123' });

    expect(await controller.signin(dto)).toEqual({ access_token: '123' });
    expect(mockAuthService.signIn).toHaveBeenCalledWith(dto);
  });
});
