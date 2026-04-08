import userModel  from "../models/userModel.js";

const addToCart = async(req, res)=>{
try {
const {userId, itemId, size} = req.body;
const userData = await userModel.findById(userId);
if(!userData) return res.status(404).json({success:false, message: "User not found"});
let cartData = userData.cartData || {};

if(cartData[itemId]){
    if(cartData[itemId][size]){
       cartData[itemId][size] += 1
    }else{
           cartData[itemId][size] = 1
    }
}else{
       cartData[itemId] = {};
          cartData[itemId][size] = 1
}

 await userModel.findByIdAndUpdate(userId, {cartData})
 return res.json({success: true, message: "Added to cart", cartData})
} catch (error) {
    console.log(error);
     return res.json({success: false, message: "server issue"})
}
}


const updateCart = async (req, res)=>{
try {
    const {userId, itemId, size, quantity} = req.body;
    const userData = await userModel.findById(userId);
    if(!userData) return res.status(404).json({success:false, message: "User not found"});
    const cartData = userData.cartData || {};
    if(!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][size] = quantity;
    await userModel.findByIdAndUpdate(userId, {cartData});
    return res.json({success: true, message: "Updated Cart", cartData});
} catch (error) {
    console.log(error);
    return res.json({success: false, message: "server issue"})
}
}


const getUserCart = async(req, res)=>{
try {
    const {userId} = req.body
    const userData = await userModel.findById(userId)
    if(!userData) return res.status(404).json({success:false, message: "User not found"});
    const cartData = userData.cartData || {};
    return res.json({success: true, cartData})

} catch (error) {
    console.log(error);
    return res.json({success: false, message: "server issue"})
}
}

export{addToCart, updateCart, getUserCart}