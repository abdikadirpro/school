import Attendance from "../modals/attendanceModel.js";

export const createAttendance = async (req, res) => {
  try {
    const { date, class: classId, records } = req.body;

    if (!date || !classId || !records) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Convert classId to string to match schema
    const classStr = String(classId);

    let existing = await Attendance.findOne({ date, class: classStr });
    if (existing) {
      existing.records = records;
      await existing.save();
      return res.status(200).json(existing);
    }

    const attendance = new Attendance({ date, class: classStr, records });
    const saved = await attendance.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error("Error saving attendance:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// get attendance 

export const getAllAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({});
    res.status(200).json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
