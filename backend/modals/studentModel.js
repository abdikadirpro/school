// models/studentModel.js
import mongoose from "mongoose";

const { Schema } = mongoose;

const studentSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  grade: {
    type: String,
    required: true,
    trim: true
  },
  class: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true
  },
  address: {
    type: String,
    trim: true
  },
gender: {
  type: String,
  enum: ["male", "female", "other"],
  lowercase: true,
  default: "male"
},

  parent: {
    type: String,
    required: true,
    trim: true
  },

  parentPhone: {
    type: String,
    required: true,
    trim: true
  }
}, { timestamps: true });

export default mongoose.model("Student", studentSchema);
