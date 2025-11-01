// routes/studentRoute.js
import Teacher from '../modals/teacherModel.js'
import express from "express";
import { createTeacher, getTeacher } from "../controller/teacherController.js";

const teacherRouter = express.Router();

// for testing, disable `authenticate` until login is working
teacherRouter.post("/teacher", /*authenticate,*/ createTeacher);
teacherRouter.get("/teacher", /*authenticate,*/ getTeacher);


teacherRouter.delete("/:id", async (req, res) => {
  console.log("DELETE request received for teacher id:", req.params.id);
  try {
    const deletedTeacher = await Teacher.findByIdAndDelete(req.params.id);
    if (!deletedTeacher) {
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
teacherRouter.put("/:id", async (req, res) => {
  try {
    const updatedTeacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedTeacher) return res.status(404).json({ message: "Not found" });
    res.json(updatedTeacher);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default teacherRouter;
