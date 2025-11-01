import express from "express";
import { addSalary } from "../controller/salaryController.js";
import Salary from "../modals/salaryModel.js";

const routerSalary = express.Router();

// Add salary
routerSalary.post("/add", addSalary);

// Get all salaries
routerSalary.get("/all", async (req, res) => {
  try {
    const salaries = await Salary.find().populate("teacherId");
    res.json(salaries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Get single teacher by ID
routerSalary.get("/:id", async (req, res) => {
  try {
    const teacher = await Salary.findById(req.params.id);
    if (!teacher) return res.status(404).json({ error: "Teacher not found" });
    res.json(teacher);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default routerSalary;
