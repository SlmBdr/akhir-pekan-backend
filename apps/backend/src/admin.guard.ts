import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    
    // Try to get token from cookies or authorization header
    let token = request.cookies?.['token'];
    
    if (!token && request.headers.authorization) {
      const [type, credentials] = request.headers.authorization.split(' ');
      if (type === 'Bearer') {
        token = credentials;
      }
    }

    if (!token) {
      throw new UnauthorizedException('No authorization token found');
    }

    try {
      const response = await firstValueFrom(
        this.authClient.send({ cmd: 'verify-token' }, { token })
      );

      if (response && response.success) {
        request.admin = response.admin;
        return true;
      } else {
        throw new UnauthorizedException(response?.error || 'Token verification failed');
      }
    } catch (error) {
      throw new UnauthorizedException('Authentication microservice error');
    }
  }
}
