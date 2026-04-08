import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/dataBase.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoutes.js';
import productRouter from './routes/productRoutes.js';
import cartRouter from './routes/cartRoutes.js';
import orderRouter from './routes/orderRoutes.js';

const app = express();
dotenv.config({ path: '.env' })


app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4000;

connectDB();

connectCloudinary()

app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)




app.get('/', (req, res)=>{
    res.json({message: "Testing api"})
})

console.log(process.env.MONGO_DB);


app.listen(PORT, ()=>{
   
    console.log(`http://localhost:${PORT}`);
})



