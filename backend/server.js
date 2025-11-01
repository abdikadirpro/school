

import express from 'express';
import connectDB from './config/db.js';
import chalk from 'chalk'
import cors from 'cors';
import userRouter from './routes/user.js';
import cookieParser from 'cookie-parser';
import studentRouter from './routes/student.js';
import teacherRouter from './routes/teacher.js';
import classRouter from './routes/class.js';
import routerAttendance from './routes/attendance.js';
import routerFee from './routes/fee.js';
import userAmisRouter from './routes/userAdmis.js';
import ExamRouter from './routes/exam.js';
import timetableRouter from './routes/timetable.js';
import routerNotify from './routes/notificationRouter.js'
import routerParent from './routes/parent.js';
import routerAdmin from './routes/adminRouter.js';
import routerUserfee from './routes/userfee.js';
import routerTeacherAttendance from './routes/teacherAttendance.js';
import routerSalary from './routes/salary.js';









const app = express();
app.use(cors());
const PORT = 8000;
app.use(express.json())
app.use(cookieParser())

app.use('/api/user',userRouter)
app.use('/api/studentModel',studentRouter)
app.use('/api/teacherModel',teacherRouter)
app.use('/api/classModel',classRouter)
app.use('/api/attendanceModel',routerAttendance)
app.use('/api/userAdmisModel',userAmisRouter)
app.use('/api/examModel',ExamRouter)
app.use('/api/timetableModel',timetableRouter)
app.use('/api/notificationModel',routerNotify)
app.use('/api/parentModel',routerParent)
app.use('/api/adminModel',routerAdmin)
app.use('/api/userfeeModel',routerUserfee)
app.use('/api/teacherAttendanceModel',routerTeacherAttendance)
app.use("/api/feeModel",routerFee );
app.use("/api/salaryModel",routerSalary );


connectDB();
app.listen(PORT,()=>{
console.log(`${chalk.green.bold('server is started well')}  ${PORT}`);
})