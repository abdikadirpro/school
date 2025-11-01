
import TeacherAttendance from "../modals/teacherAttendanceModel.js";

import express from "express";

import {  addTeacherAttendance, getTeacherAttendance, loginUser } from "../controller/teacherAttendanceController.js";

const routerTeacherAttendance = express.Router();



// POST add new fee user
routerTeacherAttendance.post("/teacherAttendance", addTeacherAttendance);
routerTeacherAttendance.get("/teacherAttendance", getTeacherAttendance);
routerTeacherAttendance.post("/login", loginUser);


routerTeacherAttendance.delete("/:id", async (req, res) => {
  console.log("DELETE request received for student id:", req.params.id);
  try {
    const deletedTeacherAttendance = await TeacherAttendance.findByIdAndDelete(req.params.id);
    if (!deletedTeacherAttendance) {
      console.log("Student not found!");
      return res.status(404).json({ message: "Not found" });
    }
   
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

export default routerTeacherAttendance;
