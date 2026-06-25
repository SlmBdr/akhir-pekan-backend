import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { AuthServiceService } from './auth-service.service';

@Controller()
export class AuthServiceController {
  constructor(private readonly authServiceService: AuthServiceService) {}

  @MessagePattern({ cmd: 'login' })
  async login(payload: any) {
    return this.authServiceService.login(payload);
  }

  @MessagePattern({ cmd: 'verify-token' })
  async verifyToken(payload: { token: string }) {
    return this.authServiceService.verifyToken(payload);
  }
}
