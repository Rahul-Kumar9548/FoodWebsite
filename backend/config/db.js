import mongoose from "mongoose";

export const connectDB = async()=>{
    await mongoose.connect('mongodb+srv://rahulkumar290399:RahulK954847@cluster0.vllrk.mongodb.net/Food-Delivery-app').then(()=>console.log("DB Connected"));
}