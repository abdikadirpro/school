// models/teacherModel.js
import mongoose from "mongoose";

const { Schema } = mongoose;

const classSchema = new Schema({
  name: {
    type: String,
    required: true,   // fixed: "require" -> "required"
  },
 

});

export default mongoose.model("Class", classSchema);
