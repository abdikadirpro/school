import Fee from "../modals/feeModel.js";
import Student from "../modals/studentModel.js";


export const createFee = async (req, res) => {
  try {
    const {
      studentId,
      totalPayment,
      paidAmount,
      remainingAmount,
      paymentType,
      month,
      date,
      mark,
      createdBy
    } = req.body;

    // Fetch the student
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Create fee record with student snapshot
    const fee = new Fee({
      studentId,
      studentName: student.name,    // save student name
      studentClass: student.class,  // save student class
      totalPayment,
      paidAmount,
      remainingAmount,
      paymentType,
      month,
      date,
      mark,
       createdBy,
      paid: remainingAmount == 0
    });

    await fee.save();
    res.status(201).json({ message: "Fee record created successfully", fee });
  } catch (error) {
    console.error("Error creating fee:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
