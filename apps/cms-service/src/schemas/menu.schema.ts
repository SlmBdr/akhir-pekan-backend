import mongoose, { Schema, Document } from 'mongoose';

export interface MenuDocument extends Document {
  title: string;
  slug: string;
  order: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MenuModel extends mongoose.Model<MenuDocument> {}

export const MenuSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Menu = mongoose.model<MenuDocument, MenuModel>(
  'Menu',
  MenuSchema,
);

