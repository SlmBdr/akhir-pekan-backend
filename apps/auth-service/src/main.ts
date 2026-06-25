import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AuthServiceModule } from './auth-service.module';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environmental variables
dotenv.config({ path: path.join(__dirname, '../../../.env') });

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AuthServiceModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.AUTH_SERVICE_HOST || '127.0.0.1',
        port: parseInt(process.env.AUTH_SERVICE_PORT || '5001', 10),
      },
    },
  );
  await app.listen();
  console.log(`Auth Service is running on TCP port ${process.env.AUTH_SERVICE_PORT || 5001}`);
}
bootstrap();
