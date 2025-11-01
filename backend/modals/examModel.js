  import mongoose from "mongoose";

  const { Schema } = mongoose;

  const examSchema = new Schema(
    {
      examType: {
        type: String,
        required: true,
        trim: true,
      },
      value: {
        type: String, // keep String if you want flexibility, or Number if strictly numeric
        required: true,
        trim: true,
      },
      examDate: {
        type: Date,
        required: true,
      },
      classes: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Class",
        },
      ],
    },
    { timestamps: true }
  );

  export default mongoose.model("Exam", examSchema);
