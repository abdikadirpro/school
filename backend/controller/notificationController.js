import Teacher from "../modals/teacherModel.js";
import Notification from "../modals/notificationModel.js";
import nodemailer from "nodemailer";
import twilio from "twilio";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // your email
    pass: process.env.EMAIL_PASS  // app password
  }
});

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

export const sendTeacherNotification = async (req, res) => {
  try {
    const { teacherId, subject, message } = req.body;

    const teacher = await Teacher.findById(teacherId);
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    // Send email
    if (teacher.email) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: teacher.email,
        subject: `Class Reminder: ${subject}`,
        text: message
      });
    }

    // Send SMS
    if (teacher.phone) {
      await client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: teacher.phone
      });
    }

    // Save notification to DB
    const notification = await Notification.create({ teacher: teacherId, subject, message });

    res.status(200).json({ message: "Notification sent successfully", notification });
    console.log(message);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
     console.log(err);
  }
};
