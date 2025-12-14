import mongoose, { Document, Schema, Model } from "mongoose";

export interface ICoverLetter extends Document {
  user: mongoose.Types.ObjectId;
  job: mongoose.Types.ObjectId;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const CoverLetterSchema: Schema<ICoverLetter> = new Schema<ICoverLetter>(
  {
    user: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    job: { type: mongoose.Types.ObjectId, ref: "Job", required: true },
    content: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const CoverLetter: Model<ICoverLetter> = mongoose.model<ICoverLetter>(
  "CoverLetter",
  CoverLetterSchema
);

export default CoverLetter;
