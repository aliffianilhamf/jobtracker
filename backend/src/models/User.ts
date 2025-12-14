import mongoose, { Document, Schema, Model } from "mongoose";

export interface IUser extends Document {
  fullname: string;
  email: string;
  cvUrl?: string;
  password: string;
}

const UserSchema: Schema<IUser> = new Schema<IUser>(
  {
    fullname: { type: String, required: true, minlength: 3, maxlength: 50 },
    email: { type: String, required: true, unique: true },
    cvUrl: { type: String },
    password: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const User: Model<IUser> = mongoose.model<IUser>("User", UserSchema);

export default User;
