import mongoose from "mongoose" 

export const test_app = ()=> {

}
const connectDB = async ()=> {
    try{
        mongoose.connect(process.env.MONGODB_URI)

        console.log("MongoDB connected")
    }
    catch(error){
        console.log(`Database connection error : ${error}`)
    }
}

export default connectDB;