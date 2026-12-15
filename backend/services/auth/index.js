import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"

dotenv.config()

app.use(express.json())
const app = express() 

const PORT = process.env.PORT

app.get('/', (req,res)=>{
    res.json({
        message: "Hello from auth"
    })
})

app.listen(PORT, ()=>{
    console.log(`Hello from auth, started at ${PORT}`)
    connectDB()
})
