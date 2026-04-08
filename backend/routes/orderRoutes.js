import express from 'express'
import { placeOrder, placeOrderStripe, placeOrderRazorpay, userOrder, allOrders, updateStatus } from '../controllers/orderCntroller.js'
import adminAuth from '../middleware/adminAuth.js';
import authenticateUser from '../middleware/authUser.js';


const orderRouter = express.Router()

//Admin Features
orderRouter.post('/list',adminAuth, allOrders);
orderRouter.post('/status',adminAuth, updateStatus);

//Payment Features
orderRouter.post('/place',authenticateUser, placeOrder);
orderRouter.post('/stripe',authenticateUser, placeOrderStripe);
orderRouter.post('/razorpay',authenticateUser, placeOrderRazorpay);

//User Features
orderRouter.post('/userorders',authenticateUser, userOrder);


export default orderRouter