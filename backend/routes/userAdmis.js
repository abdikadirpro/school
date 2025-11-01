import express from 'express';
import {
  registerUserAdmis,

  getAllUsers,
  updateUserAdmis,
  deleteUserAdmis,
  loginUser,
} from '../controller/userAdmisControl.js';

const userAmisRouter = express.Router();

userAmisRouter.post('/register', registerUserAdmis);
userAmisRouter.post('/loginUserAd', loginUser);
userAmisRouter.get('/all', getAllUsers);        // ← list all users
userAmisRouter.put('/:id', updateUserAdmis);    // ← update one user
userAmisRouter.delete('/:id', deleteUserAdmis); // ← delete one user

export default userAmisRouter;
