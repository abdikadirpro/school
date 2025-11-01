import Timetable from "../modals/timetableModel.js";

// ➕ Add timetable
export const addTimetable = async (req, res) => {
  try {
    const { course, teachers, classes, day, startHour, endHour, notify } = req.body;

    // Validate required fields
    if (!course || !teachers || teachers.length === 0 || !classes || classes.length === 0 || !day || !startHour || !endHour) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Convert strings to ObjectId (if needed)
    const teachersObjIds = teachers.map(id => id); // MongoDB automatically casts string to ObjectId
    const classesObjIds = classes.map(id => id);

    const newTimetable = new Timetable({
      course,
      teachers: teachersObjIds,
      classes: classesObjIds,
      day,
      startHour,
      endHour,
      notify
    });

    await newTimetable.save();
    res.status(201).json({ message: "Timetable saved successfully", timetable: newTimetable });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 📖 Get all timetables
export const getTimetables = async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate("teachers", "name")   // updated field name
      .populate("classes", "name")    // updated field name
      .sort({ day: 1, startHour: 1 });

    res.status(200).json(timetables);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
