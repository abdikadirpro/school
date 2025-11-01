import Userfee from "../modals/userfeeModel.js";

// Add a new fee user
export const addFeeUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    const existing = await Userfee.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const newUserfee = new Userfee({ name, email, phone, password });
    await newUserfee.save();
    res.status(201).json({ message: "Userfee user added successfully", Userfee: newUserfee });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===== Get All userfee =====
export const getUserfee = async (req, res) => {
  try {
    const userfee = await Userfee.find();
    res.status(200).json(userfee);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

