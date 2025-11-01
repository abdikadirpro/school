import mongoose from "mongoose";

const { Schema } = mongoose;

const notificationSchema = new Schema({
  teacher: { type: Schema.Types.ObjectId, ref: "Teacher", required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  sentAt: { type: Date, default: Date.now }
});

export default mongoose.model("Notification", notificationSchema);
