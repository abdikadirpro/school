// controller/teacherController.js
import Teacher from "../modals/teacherModel.js";

// Create a teacher
export const createTeacher = async (req, res) => {
  try {
    const { name, subject, phone, email } = req.body;

    if (!name || !subject) {
      return res.status(400).json({ message: "Name and subject are required" });
    }

    const teacher = new Teacher({
      name,
      subject,
      phone: phone || "",  // optional
      email: email || ""   // optional
    });

    const savedTeacher = await teacher.save();
    res.status(201).json(savedTeacher);
  } catch (error) {
    console.error("Error creating Teacher:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all teachers
export const getTeacher = async (req, res) => {
  try {
    const teachers = await Teacher.find(); // includes phone and email automatically
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Optional: Update teacher
export const updateTeacher = async (req, res) => {
  try {
    const { name, subject, phone, email } = req.body;

    const updatedTeacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      { name, subject, phone, email },
      { new: true, runValidators: true }
    );

    if (!updatedTeacher) return res.status(404).json({ message: "Teacher not found" });

    res.status(200).json({ message: "Teacher updated", teacher: updatedTeacher });
  } catch (err) {
    console.error("Update Teacher Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
