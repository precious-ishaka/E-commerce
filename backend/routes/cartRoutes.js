import express from 'express'
import authenticateUser from '../middleware/authUser.js';
import { getUserCart, updateCart, addToCart } from "../controllers/cartController.js";

const cartRouter = express.Router()



cartRouter.post('/get',authenticateUser, getUserCart);
cartRouter.post('/add',authenticateUser,  addToCart);
cartRouter.post('/update', updateCart);


export default cartRouter
