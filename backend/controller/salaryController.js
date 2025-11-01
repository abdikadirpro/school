import Salary from "../modals/salaryModel.js";
import Teacher from "../modals/teacherModel.js";

// Add a salary payment
export const addSalary = async (req, res) => {
  try {
    const { teacherId, month, year, totalSalary, paidAmount, remainingAmount, status } = req.body;

    const salary = new Salary({
      teacherId,
      month,
      year: Number(year),
      totalSalary: Number(totalSalary) || 0,
      paidAmount: Number(paidAmount) || 0,
      remainingAmount: Number(remainingAmount) || 0,
      status
    });

    await salary.save();
    res.status(201).json(salary);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};






