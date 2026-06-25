import mongoose, { Schema, Document } from 'mongoose';

export interface PageSection {
  id: string;
  type: string; // 'hero' | 'about-intro' | 'showcase-grid' | 'article-feed' | 'collab-form' | 'contact-form'
  content: any;
  order: number;
}

export interface PageDocument extends Document {
  title: string;
  slug: string;
  menuId?: string | null;
  sections: PageSection[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PageModel extends mongoose.Model<PageDocument> {}

const PageSectionSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    content: {
      type: Schema.Types.Mixed,
      default: {},
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    _id: false,
  },
);

export const PageSchema = new Schema(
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
    menuId: {
      type: Schema.Types.ObjectId,
      ref: 'Menu',
      default: null,
    },
    sections: {
      type: [PageSectionSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Page = mongoose.model<PageDocument, PageModel>(
  'Page',
  PageSchema,
);

