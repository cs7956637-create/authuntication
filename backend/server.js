import express from "express"
import cors from "cors"
import 'dotenv/config'
import cookieParser from "cookie-parser"
import connectDB from "./config/db.js";
import authRouter from "./routes/authroute.js";

const app= express();
const port =process.env.PORT || 4000
connectDB()
const allowedOrigins =['http://localhost:5173']
app.use(express.json())
app.use(cookieParser())
app.use(cors({origin:allowedOrigins,credentials:true}))



app.get("/",(req,res)=>{
    res.send("api working")
})
app.use('/api/auth',authRouter)

app.listen(port,()=>{
    console.log(`Server started on PORT :${port}`);
    
});