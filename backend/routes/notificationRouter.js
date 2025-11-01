import express from "express";
import { sendTeacherNotification } from "../controller/notificationController.js";

const routerNotify = express.Router();

routerNotify.post("/send", sendTeacherNotification);

export default routerNotify;
