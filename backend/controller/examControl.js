import Exam from "../modals/examModel.js";

import Class1 from "../modals/classModel.js";



// Create new exam
export const createExam = async (req, res) => {
  try {
    console.log("📥 Received body:", req.body);  // 👈 add this line

    let { examType, value, examDate, classes } = req.body;

    if (!examType?.trim() || !value?.trim() || !examDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!classes || !Array.isArray(classes) || classes.length === 0) {
      return res.status(400).json({ message: "At least one class must be selected" });
    }

    const examDateObj = new Date(examDate);
    if (isNaN(examDateObj.getTime())) {
      return res.status(400).json({ message: "Invalid exam date" });
    }

    const newExam = new Exam({
      examType: examType.trim(),
      value: value.trim(),
      examDate: examDateObj,
      classes,
    });

    await newExam.save();
    res.status(201).json(newExam);
  } catch (err) {
    console.error("Error creating exam:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all exams
export const getExam = async (req, res) => {
  try {
    const exams = await Exam.find().populate("classes", "name");
    res.status(200).json(exams);
  } catch (err) {
    console.error("Error fetching exams:", err);
    res.status(500).json({ message: "Server error" });
  }
};

