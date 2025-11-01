import express from "express";
import mongoose from "mongoose";

import Timetable from '../modals/timetableModel.js'
import { addTimetable, getTimetables } from "../controller/timetableControl.js";

const timetableRouter = express.Router();

// ➕ Create timetable
timetableRouter.post("/timetable", addTimetable);

// 📖 Get all timetables
timetableRouter.get("/timetable", getTimetables);

// 📖 Get timetable by ID
timetableRouter.get("/timetable/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const timetable = await Timetable.findById(id)
      .populate("teachers", "name")   // updated field name
      .populate("classes", "name");   // updated field name

    if (!timetable) return res.status(404).json({ message: "Timetable not found" });

    res.status(200).json(timetable);
  } catch (error) {
    console.error("Get Timetable Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ❌ Delete timetable
timetableRouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const deleted = await Timetable.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ message: "Timetable not found" });

    res.status(200).json({ message: "Timetable deleted successfully" });
  } catch (error) {
    console.error("Delete Timetable Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// 📝 Update timetable
timetableRouter.put('/:id', async (req, res) => {
  try {
    const updated = await Timetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Timetable not found" });
    res.status(200).json({ message: "Timetable updated", timetable: updated });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default timetableRouter;
