import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthServiceController } from './auth-service.controller';
import { AuthServiceService } from './auth-service.service';
import { Admin, AdminSchema } from './schemas/admin.schema';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env configuration
dotenv.config({ path: path.join(__dirname, '../../../.env') });

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/teater_akhir_pekan'),
    MongooseModule.forFeature([{ name: Admin.modelName, schema: AdminSchema }]),
  ],
  controllers: [AuthServiceController],
  providers: [AuthServiceService],
})
export class AuthServiceModule {}
