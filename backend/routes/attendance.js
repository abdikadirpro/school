import express from "express";
import { createAttendance, getAllAttendance } from "../controller/attendanceControll.js";

const routerAttendance = express.Router();

// Save attendance
routerAttendance.post("/attendance", createAttendance);
routerAttendance.get("/attendance", getAllAttendance);

export default routerAttendance;
