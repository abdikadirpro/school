import mongoose from "mongoose";

const { Schema } = mongoose;

const parentSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String },
  address: { type: String },
  phone: { type: String },
  gender: { type: String, enum: ["Male", "Female", "Other"] }
}, { timestamps: true });

export default mongoose.model("Parent", parentSchema);
