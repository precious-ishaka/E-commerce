import express from 'express';
import { getUsers, getUserById, registerUser, loginUser, adminLogin } from '../controllers/userController.js';



const userRouter = express.Router();

userRouter.get('/users', getUsers);
userRouter.get('/users/:id', getUserById);
userRouter.post('/register', registerUser);
userRouter.post('/admin', adminLogin)
userRouter.post('/login', loginUser)


export default userRouter