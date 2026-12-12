import { registerUser, loginUser } from "../services/authSeverice.js";
import asyncHanlder from '../utils/asyncHandler.js'

export const register = asyncHanlder( async (req, res, next) => {
    const user = await registerUser(req.body)

    res.status(201).json({
        success: true,
        message: "User Created Succesfully",
        data : {
            id: user._id,
            name: user.name,
            email: user.email
        }
    })
})

export const login = asyncHanlder( async(req, res, next) => {

    const {user, accessToken, refreshToken} = await loginUser(req.body);

   const isProduction = process.env.NODE_ENV === "production";;

   res.cookie("accessToken", accessToken, {
    httpOnly:true,
    secure:isProduction,
    sameSite:"lax",
    maxAge: 15 *60 * 1000
   })


   res.cookie("refreshToken", refreshToken, {
    httpOnly : true,
    sameSite: "lax",
    secure: isProduction,
    maxAge : 7 * 24 * 60 * 60 * 1000,
    path: '/api/v1/auth'
   })

    res.status(200).json({
        success:true,
        message:"Login Successful",
        data: {
            id:user._id,
            name:user.name,
            email:user.email
        }
    })
})


export const getprofile = asyncHanlder(async (req, res, next) => {

    res.json({
        success:true,
        user: req.user
    })
})
