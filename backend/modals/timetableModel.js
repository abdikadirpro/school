// modals/timetableModel.js
import mongoose from "mongoose";

const { Schema } = mongoose;

const timetableSchema = new Schema({
  course: { type: String, required: true },
  teachers: [{ type: Schema.Types.ObjectId, ref: "Teacher", required: true }],
  classes: [{ type: Schema.Types.ObjectId, ref: "Class", required: true }],
  day: { type: String, required: true },
  startHour: { type: String, required: true }, // "HH:mm"
  endHour: { type: String, required: true },   // "HH:mm"
  notify: { type: String }, // optional message
}, { timestamps: true });

export default mongoose.model("Timetable", timetableSchema);

