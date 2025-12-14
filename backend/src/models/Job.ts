import mongoose, { Document, Schema, Model } from "mongoose";

export interface IJob extends Document {
  user: mongoose.Types.ObjectId;
  title: string;
  description: string;
  company: string;
  jobType: string;
  salaryRange: {
    min: number;
    max: number;
  };
  status: "Applied" | "Interviewed" | "Offered" | "Rejected" | "Accepted";
  createdAt: Date;
  updatedAt: Date;
}

// 1 User can have many Jobs
const JobSchema: Schema<IJob> = new Schema<IJob>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    company: { type: String, required: true },
    jobType: { type: String, required: true },
    salaryRange: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
    },
    status: {
      type: String,
      enum: ["Applied", "Interviewed", "Offered", "Rejected", "Accepted"],
      default: "Applied",
    },
  },
  {
    timestamps: true,
  }
);

export const Job: Model<IJob> = mongoose.model<IJob>("Job", JobSchema);

export default Job;
