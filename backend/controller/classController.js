// controller/studentController.js
import Classo from "../modals/classModel.js";

export const createClass = async (req, res) => {
  try {
    const { name} = req.body;

    if (!name  ) {
      return res.status(400).json({ message: "field is required" });
    }

    const class1 = new Classo({
      name,
   
    });

    const savedClass = await class1.save();
    res.status(201).json(savedClass);
    console.log('saved a class')
  } catch (error) {
    console.error("Error creating class :", error);
    res.status(500).json({ message: "Server error" });
  }
};

// controller/studentController.js
export const getClass = async (req, res) => {
  try {
    const classes = await Classo.find();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

