import { generateGoogleAuthUrl, handleGoogleOAuthCallback } from "../services/googleOAuthService.js";
import asyncHandler from "../utils/asyncHandler.js";
import ErrorHandler from "../utils/errorHandler.js";


export const connectYouTube = asyncHandler( async (req, res, next) => {

    const authUrl = await generateGoogleAuthUrl(req.user._id);
    return res.redirect(authUrl)
})

export const youtubeCallback = asyncHandler(async (req,res) => {
    const {code, state,error} = req.query

    if(error){
        throw new ErrorHandler(400, "Google authorization was denied")

    }

    const result = await handleGoogleOAuthCallback(code,state)

    res.status(200).json({
        success:true,
        message:"Google authorization successfull",
        userId:result.userId
    })
})