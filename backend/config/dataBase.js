import mongoose from "mongoose";


const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_DB)
    console.log("Database connected successfully");
    
    } catch (error) {
        console.log('error connecting database');
        
        console.error(error);
        process.exit(1)
    }
}


export default connectDB