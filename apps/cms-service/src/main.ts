import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { CmsServiceModule } from './cms-service.module';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environmental variables
dotenv.config({ path: path.join(__dirname, '../../../.env') });

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    CmsServiceModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.CMS_SERVICE_HOST || '127.0.0.1',
        port: parseInt(process.env.CMS_SERVICE_PORT || '5002', 10),
      },
    },
  );
  await app.listen();
  console.log(`CMS Service is running on TCP port ${process.env.CMS_SERVICE_PORT || 5002}`);
}
bootstrap();
