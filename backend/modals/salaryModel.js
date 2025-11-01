// models/Salary.js
  import mongoose from "mongoose";

const salarySchema = new mongoose.Schema({
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher", required: true },
  month: { type: String, required: true }, // e.g., "September"
  year: { type: Number, required: true },  // e.g., 2025
  totalSalary: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  remainingAmount: { type: Number, default: 0 },
  paymentDate: { type: Date, default: Date.now },
  status: { type: String, default: "Unpaid" } // Paid / Partial / Unpaid
});

export default mongoose.model("Salary", salarySchema);
