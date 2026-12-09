import mongoose from "mongoose";
import dotenv from 'dotenv'


const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB connected successfully  ${mongoose.connection.host}`)

   

    }catch(error){
        console.error(`Error connecting DB : ${error}`)
        process.exit(1);
    }
}

export const disconnectDB =async () => {
    try{
        await mongoose.disconnect()
        console.log(`MongoDB disconnected successfully from ${mongoose.connection.host}`)
    }catch(error){
        console.error( `Error while disconnecting DBD : ${error.message}`)
        throw error;
    }
}
export default connectDB