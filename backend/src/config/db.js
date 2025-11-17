import mongoose from 'mongoose';


export const connectDB = () => {
    //database connection logic here
    try{
        mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected successfully");

    }  catch(error){
        console.error("Database connection failed", error);
        process.exit(1);
    }
}