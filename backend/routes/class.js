import Class1 from '../modals/classModel.js'
import express from "express";
import { createClass, getClass } from "../controller/classController.js";

const classRouter = express.Router();

// for testing, disable `authenticate` until login is working
classRouter.post("/class", /*authenticate,*/ createClass);
classRouter.get("/class", /*authenticate,*/ getClass);


classRouter.delete("/:id", async (req, res) => {
  console.log("DELETE request received for class id:", req.params.id);
  try {
    const deletedClass = await Class1.findByIdAndDelete(req.params.id);
    if (!deletedClass) {
      console.log("Classs not found!");
      return res.status(404).json({ message: "Not found" });
    }
   
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

 // update 

 classRouter.put("/:id", async (req, res) => {
  try {
    const updatedClass = await Class1.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedClass) return res.status(404).json({ message: "Not found" });
    res.json(updatedClass);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default classRouter;
