// controller/studentController.js
import Student from "../modals/studentModel.js";

// Create a student
export const createStudent = async (req, res) => {
  try {
    const { name, grade, class: classId, address, gender, parent, parentPhone } = req.body;

    // Only required fields
    if (!name || !grade || !classId || !parent || !parentPhone) {
      return res.status(400).json({ message: "Name, grade, class, parent, and parentPhone are required" });
    }

    const student = new Student({
      name,
      grade,
      class: classId,
      address: address || "",
      gender: gender || "Male",
      parent,
      parentPhone
    });

    const savedStudent = await student.save();
    res.status(201).json(savedStudent);
  } catch (error) {
    console.error("Error creating Student:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// Get all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("class");
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update a student
export const updateStudent = async (req, res) => {
  try {
    const { name, grade, class: classId, address, gender, parent, parentPhone } = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { name, grade, class: classId, address, gender, parent, parentPhone },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) return res.status(404).json({ message: "Student not found" });

    res.status(200).json({ message: "Student updated", student: updatedStudent });
  } catch (err) {
    console.error("Update Student Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete a student
export const deleteStudent = async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Student not found" });
    res.status(200).json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("Delete Student Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
