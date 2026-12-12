import { refreshUserToken } from "../services/tokenService.js";
import asyncHanlder from "../utils/asyncHandler.js";


export  const refreshToken = asyncHanlder( async (req,res,next) => {

    const refreshToken = req.cookies?.refreshToken

    const {accessToken, refreshToken:newRefreshToken} = await refreshUserToken(refreshToken)

    const isProduction = process.env.NODE_ENV === "production"

    res.cookie('accessToken', accessToken, {
        httpOnly:true,
        secure:isProduction,
        sameSite: "lax",
        maxAge: 15 * 60 * 1000
    })

    res.cookie('refreshToken', newRefreshToken, {
        httpOnly:true,
        secure:isProduction,
        sameSite: "lax",
        maxAge: 7* 24* 60 * 60 * 1000,
        path: '/api/v1/auth'
    })

    res.status(200).json({
        success:true,
        message: "Token Refreshed Succesfully"
    })
})