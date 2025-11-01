import User from '../routes/user.js';
import Users from '../modals/Users.js';
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/config.js';
// user controller
const registerUser = async(req,res)=>{
    try{

       const email = req.body.email;
       const  username = req.body.username;
       const password = req.body.password;

       const isUsersExists = await Users.findOne({
       $or:[
        { email:email.toLowerCase()},
        { username:username.toLowerCase()}
       ]
     
       });
         if(isUsersExists){
         return res.status(400).json('email or username already exist')
       }
       const userInfo = new Users({
        email:email,
        username:username,
        password:password
       });
       await userInfo.save();
       userInfo.password = undefined;
       return res.status(201).send(userInfo);
    }catch(error){
   console.log('error at registerUser',error.message)
   res.json('something went wrong ' + error.message)
    }
}


export default registerUser;





export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const isUsersExists = await Users.findOne({
      email: email.toLowerCase()
    }).select("+password");

    if (!isUsersExists) {
      return res.status(400).json({ error: 'Invalid email, please try again' });
    }

    const isPasswordCorrect = await isUsersExists.comparePassword(password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ error: 'Incorrect password' });
    }

    const expiresIn = 7 * 24 * 60 * 60; // 7 days
    const token = jwt.sign({ _id: isUsersExists._id }, JWT_SECRET, { expiresIn });

    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // true in production with HTTPS
      maxAge: expiresIn * 1000
    });

    isUsersExists.password = undefined;

    res.status(200).json({
      message: 'Login successful',
      user: isUsersExists,
      token,
      expiresIn
    });

  } catch (err) {
    console.error('error at loginUser', err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

import crypto from 'crypto'; // optional for token generation

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }

        const user = await Users.findOne({ email: email.toLowerCase() });

        if (!user) {
            return res.status(404).json({ error: 'This email is invalid' });
        }

        // Generate a reset token (for demo, we just create a random string)
        const resetToken = crypto.randomBytes(20).toString('hex');

        // Normally, send email here using nodemailer
        console.log(`Send this reset link to user: http://localhost:3000/reset-password/${resetToken}`);

        res.status(200).json({ message: 'Reset link sent!' });

    } catch (err) {
        console.error('error at forgotPassword', err);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

