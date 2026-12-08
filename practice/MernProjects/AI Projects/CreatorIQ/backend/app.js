import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

const app = express();

app.use(helmet());

app.use(express.json({limit:"10mb"}));
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    
    crederentials: true,
}))


app.get("/",(req,res) => {
    res.json({
        status:"Success",
        measaage:"Server is running !!!"
    })
})


app.get("/api/v1/health", (req,res) => {
    res.status(200).json({
    status:"Success",
    meassage:"Im your Creator IQ .. Server is running !!!"
})})

export default app;