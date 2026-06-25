import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { S3Service } from './s3.service';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env configuration
dotenv.config({ path: path.join(__dirname, '../../../.env') });

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.AUTH_SERVICE_HOST || '127.0.0.1',
          port: parseInt(process.env.AUTH_SERVICE_PORT || '5001', 10),
        },
      },
      {
        name: 'CMS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.CMS_SERVICE_HOST || '127.0.0.1',
          port: parseInt(process.env.CMS_SERVICE_PORT || '5002', 10),
        },
      },
    ]),
  ],
  controllers: [AppController],
  providers: [AppService, S3Service],
  exports: [ClientsModule],
})
export class AppModule {}
