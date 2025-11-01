import mongoose from "mongoose";

const AttendanceSchema = new mongoose.Schema({
  date: { type: String, required: true },
  grade: { type: String },       // <-- added grade
  class: { type: String, required: true },
  records: [
    {
      name: String,
      present: Boolean,
      absent: Boolean,
      executed: Boolean
    }
  ]
});

const Attendance = mongoose.model("Attendance", AttendanceSchema);
export default Attendance;
