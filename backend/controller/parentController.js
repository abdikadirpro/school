import Parent from "../modals/parentModel.js";

// ➕ Add Parent
export const addParent = async (req, res) => {
  try {
    const parent = await Parent.create(req.body);
    res.status(201).json(parent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// 📃 Get All Parents
export const getParents = async (req, res) => {
  try {
    const parents = await Parent.find();
    res.status(200).json(parents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✏️ Update Parent
export const updateParent = async (req, res) => {
  try {
    const parent = await Parent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!parent) return res.status(404).json({ message: "Parent not found" });
    res.status(200).json(parent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// 🗑️ Delete Parent
export const deleteParent = async (req, res) => {
  try {
    const parent = await Parent.findByIdAndDelete(req.params.id);
    if (!parent) return res.status(404).json({ message: "Parent not found" });
    res.status(200).json({ message: "Parent deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
