import express from "express";
import { createExam,  getExam } from "../controller/examControl.js";
import Exam from "../modals/examModel.js";

const ExamRouter = express.Router();

ExamRouter.post("/exam", createExam);
ExamRouter.get("/exam", getExam);









ExamRouter.delete('/exam/:id',async(req,res)=>{
  try {
    const { id } = req.params;
    const deleted = await Exam.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ message: "Exam not found" });

    res.status(200).json({ message: "Exam deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
})


// Update exam
// Get single exam by ID
ExamRouter.get("/:id", async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id).populate("class");
    if (!exam) return res.status(404).json({ message: "Exam not found" });
    res.json(exam);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

ExamRouter.put("/:id", async (req, res) => {
  try {
    const { examType, value, examDate, classes } = req.body;

    // Validate ObjectId first
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid exam ID" });
    }

    const exam = await Exam.findByIdAndUpdate(
      req.params.id,
      { examType, value, examDate, classes },
      { new: true, runValidators: true } // return updated doc and validate
    ).populate("classes"); // ✅ plural, matches schema field

    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }

    res.status(200).json(exam);
  } catch (err) {
    console.error("Update Exam Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});





export default ExamRouter;
