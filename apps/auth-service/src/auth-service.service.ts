import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Admin, AdminDocument } from './schemas/admin.schema';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthServiceService implements OnModuleInit {
  private jwtSecret: string;

  constructor(
    @InjectModel(Admin.modelName) private adminModel: Model<AdminDocument>,
  ) {
    this.jwtSecret = process.env.JWT_SECRET || 'super_secret_key_for_teater_akhir_pekan_2026';
  }

  async onModuleInit() {
    await this.seedAdmin();
  }

  private async seedAdmin() {
    const username = process.env.DEFAULT_ADMIN_USERNAME || 'admin';
    const password = process.env.DEFAULT_ADMIN_PASSWORD || 'adminakhirpekan';
    const name = process.env.DEFAULT_ADMIN_NAME || 'Admin Teater';
    
    const existingAdmin = await this.adminModel.findOne({ username });
    if (!existingAdmin) {
      const firstAdmin = await this.adminModel.findOne();
      const passwordHash = await bcrypt.hash(password, 10);
      if (firstAdmin) {
        firstAdmin.username = username;
        firstAdmin.passwordHash = passwordHash;
        firstAdmin.name = name;
        await firstAdmin.save();
        console.log('--------------------------------------------------');
        console.log(`Updated admin credentials in DB to match .env:`);
        console.log(`Username: ${username}`);
        console.log(`Password: ${password}`);
        console.log('--------------------------------------------------');
      } else {
        await this.adminModel.create({
          username,
          passwordHash,
          name,
        });
        console.log('--------------------------------------------------');
        console.log('Seeded initial admin account:');
        console.log(`Username: ${username}`);
        console.log(`Password: ${password}`);
        console.log('--------------------------------------------------');
      }
    } else {
      const passwordHash = await bcrypt.hash(password, 10);
      existingAdmin.passwordHash = passwordHash;
      existingAdmin.name = name;
      await existingAdmin.save();
      console.log('--------------------------------------------------');
      console.log(`Synced credentials for admin '${username}' to match .env.`);
      console.log('--------------------------------------------------');
    }
  }

  async login(payload: any) {
    const { username, password } = payload;
    const admin = await this.adminModel.findOne({ username });
    if (!admin) {
      return { success: false, error: 'Invalid credentials' };
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return { success: false, error: 'Invalid credentials' };
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username, name: admin.name },
      this.jwtSecret,
      { expiresIn: '1d' },
    );

    return {
      success: true,
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        name: admin.name,
      },
    };
  }

  async verifyToken(payload: { token: string }) {
    const { token } = payload;
    try {
      const decoded: any = jwt.verify(token, this.jwtSecret);
      const admin = await this.adminModel.findById(decoded.id).select('-passwordHash');
      if (!admin) {
        return { success: false, error: 'Admin not found' };
      }
      return {
        success: true,
        admin: {
          id: admin._id,
          username: admin.username,
          name: admin.name,
        },
      };
    } catch (err) {
      return { success: false, error: 'Token is invalid or expired' };
    }
  }
}
