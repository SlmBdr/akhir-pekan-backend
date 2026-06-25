import mongoose, { Schema, Document } from 'mongoose';

export interface AdminDocument extends Document {
  username: string;
  passwordHash: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AdminModel extends mongoose.Model<AdminDocument> {}

export const AdminSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Admin = mongoose.model<AdminDocument, AdminModel>(
  'Admin',
  AdminSchema,
);

