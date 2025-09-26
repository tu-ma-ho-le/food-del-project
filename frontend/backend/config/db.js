import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://tumaholenkhatho:Tumahole07@cluster0.jpqfswp.mongodb.net/food-del').then(()=>console.log("DB Connected"))
}