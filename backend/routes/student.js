import express from "express";
import Student from "../modals/studentModel.js";  

import { createStudent, getStudents } from "../controller/studentController.js";

const studentRouter = express.Router();

studentRouter.post("/student", createStudent);
studentRouter.get("/student", getStudents);

// delete student
studentRouter.delete("/:id", async (req, res) => {
  console.log("DELETE request received for student id:", req.params.id);
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      console.log("Student not found!");
      return res.status(404).json({ message: "Not found" });
    }
   
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

// update 

studentRouter.put("/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedStudent) return res.status(404).json({ message: "Not found" });
    res.json(updatedStudent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default studentRouter;
