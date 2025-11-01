// models/teacherModel.js
import mongoose from "mongoose";

const { Schema } = mongoose;

const teacherSchema = new Schema({
  name: {
    type: String,
    required: true,   // fixed
  },
  subject: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: false,  // optional
  },
  email: {
    type: String,
    required: false,  // optional
    unique: true      // optional: ensures no duplicates
  }
}, { timestamps: true }); // optional: adds createdAt and updatedAt

export default mongoose.model("Teacher", teacherSchema);
