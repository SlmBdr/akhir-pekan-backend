import mongoose, { Schema, Document } from 'mongoose';

export interface FooterDocument extends Document {
  bigText: string;
  tagline: string;
  subtagline: string;
  copyrightText: string;
  creditText: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface FooterModel extends mongoose.Model<FooterDocument> {}

export const FooterSchema = new Schema(
  {
    bigText: {
      type: String,
      required: true,
    },
    tagline: {
      type: String,
      required: true,
    },
    subtagline: {
      type: String,
      required: true,
    },
    copyrightText: {
      type: String,
      required: true,
    },
    creditText: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Footer = mongoose.model<FooterDocument, FooterModel>(
  'Footer',
  FooterSchema,
);
