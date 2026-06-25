import mongoose, { Schema, Document } from 'mongoose';

export interface ArticleDocument extends Document {
  title: string;
  slug: string;
  content: string;
  summary: string;
  category: string;
  publishedAt: Date;
  thumbnailUrl: string;
  metadata: {
    ticketLink?: string;
    eventDate?: string;
    eventLocation?: string;
    [key: string]: any;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ArticleModel extends mongoose.Model<ArticleDocument> {}

export const ArticleSchema = new Schema(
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
    content: {
      type: String,
      required: true,
    },
    summary: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['news', 'show'],
    },
    publishedAt: {
      type: Date,
      default: Date.now,
    },
    thumbnailUrl: {
      type: String,
      default: '',
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Article = mongoose.model<ArticleDocument, ArticleModel>(
  'Article',
  ArticleSchema,
);

