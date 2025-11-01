import express from 'express'
// user router
import registerUser, { forgotPassword, loginUser } from '../controller/userController.js';

const userRouter = express.Router();

userRouter.post('/register-user',registerUser );
userRouter.post('/login-user',loginUser)
userRouter.post('/forgot-password', forgotPassword);



export default userRouter;