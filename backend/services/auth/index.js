import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRoutes from "./routes/routes.js"


dotenv.config()

const app = express() 
app.use(express.json())

const PORT = process.env.PORT

app.use("/login", authRoutes)

app.get('/', (req,res)=>{
    res.json({
        message: "Hello from auth"
    })
})


app.listen(PORT, ()=>{
    console.log(`Hello from auth, started at ${PORT}`)
    connectDB()
})
