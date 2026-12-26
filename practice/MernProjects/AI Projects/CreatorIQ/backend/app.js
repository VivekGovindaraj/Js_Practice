import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import notFound from "./middlewares/notFound.js";
import errorMiddleware from "./middlewares/error.js";
import authRoutes from "./routes/authRouter.js";
import tokenRoutes from './routes/tokenRoutes.js'
import userRoutes from './routes/userRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import SocialAccountRoutes from './routes/oAuthRoutes.js'
import cookieParser from "cookie-parser";


const app = express();

app.use(helmet());

app.use(express.json({limit:"10mb"}));
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials: true,
}))


app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/auth', tokenRoutes)
app.use('/api/v1/user', userRoutes)
app.use('/api/v1/admin', adminRoutes)
app.use('/api/v1/social', SocialAccountRoutes)



if(process.env.NODE_ENV === "development"){
    app.use(morgan('dev'))
}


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

app.use(notFound)
app.use(errorMiddleware);

export default app;