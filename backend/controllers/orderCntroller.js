import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";


const placeOrder = async (req, res)=>{
try {
    const { userId, items, amount, address} = req.body;
    const orderData = {
        userId, items,
        amount, address, paymentMethod: "COD",
        payment: false, date: Date.now()
    }


const newOrder = new orderModel(orderData)
await newOrder.save()

await userModel.findByIdAndUpdate(userId, {cartData:{}})

res.json({success:true, message:"Placed Order Successfully"})

} catch (error) {
    console.log(error);
    
    res.json({success:false, message: "An Error Occured"})
}
}

const placeOrderStripe = async (req, res)=>{
    
}

const placeOrderRazorpay = async (req, res)=>{
    
}
const allOrders = async (req, res)=>{
    try {
       const orders = await orderModel.find({}) 
       res.json({success:true, orders})
    } catch (error) {
            res.json({success: false, message:"Error fetching Orders"})
    }
    
}

const userOrder = async (req, res)=>{
try {
    const {userId } = req.body;
    const orders = await orderModel.find({userId});
    res.json({success: true, orders})
} catch (error) {
     res.json({success: false, message:"Error fetching Orders"})
}
}

const updateStatus = async (req, res)=>{
    
}

export { placeOrder, placeOrderStripe, placeOrderRazorpay, userOrder, allOrders, updateStatus}