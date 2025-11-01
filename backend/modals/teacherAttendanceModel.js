import mongoose from "mongoose";
import bcrypt from "bcrypt";

const TeacherAttendanceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
}, { timestamps: true });

// Hash password before saving
TeacherAttendanceSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

TeacherAttendanceSchema.methods.comparePassword = async function(givenPassword){
    return await bcrypt.compare(givenPassword,this.password);
};
export default mongoose.model("TeacherAttendance", TeacherAttendanceSchema);
