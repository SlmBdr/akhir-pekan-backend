import mongoose, { Schema, Document } from 'mongoose';

export interface SubmissionDocument extends Document {
  type: string;
  name: string;
  email: string;
  message: string;
  metadata: {
    phone?: string;
    organization?: string;
    collabType?: string; // e.g., sponsor, media-partner, artist
    [key: string]: any;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SubmissionModel extends mongoose.Model<SubmissionDocument> {}

export const SubmissionSchema = new Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['contact', 'collab'],
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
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

export const Submission = mongoose.model<SubmissionDocument, SubmissionModel>(
  'Submission',
  SubmissionSchema,
);

