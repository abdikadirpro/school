// models/feeModel.js
  import mongoose from "mongoose";
const feeSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  studentName: { type: String, required: true },
  studentClass: { type: String, required: true },
  totalPayment: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  remainingAmount: { type: Number, default: 0 },
  paymentType: { type: String, enum: ["Cash", "Bank", "Mobile Money"], required: true },
  month: { type: String, required: true },
  date: { type: Date, required: true },
  mark: { type: String, default: "" },
   createdBy: { type: String, required: true },
  paid: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});


export default mongoose.model("Fee", feeSchema);
