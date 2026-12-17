import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"
import cors from "cors"


dotenv.config()

const PORT = process.env.PORT

const app = express() 
app.use(express.json())

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use('/auth', proxy(process.env.AUTH_SERVICE))

app.get('/', (req,res)=>{
    res.json({
        message: "Hello from gateway"
    })
})

app.listen(PORT, ()=>{
    console.log(`Gateway started at ${PORT}`)
})
