import { generateGoogleAuthUrl, handleGoogleOAuthCallback } from "../services/googleOAuthService.js";
import { saveYouTubeAccountService , getConnectedYoutubeAccountService} from "../services/socialAccountService.js";
import { getConnectedYouTubeChannelDetails, getYouTubeChannelDetails, getYoutubeVideoService , getYoutubeVideoDetailService,  } from "../services/youtubeService.js";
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

    const channelDetails = await getYouTubeChannelDetails(result.tokens?.access_token)

    const account = await saveYouTubeAccountService(result.userId, channelDetails, result.tokens)

    res.status(200).json({
        success:true,
        message:"Google authorization successfull",
        userId:result.userId,
        channel:channelDetails,
        account: {
            platform: account.platform,
            accountName: account.accountName,
            userName: account.userName,
            status: account.status,
        }
    })
})

export const getConnectedYoutubeAccounts = asyncHandler (async(req, res,next) => {
    const accounts = await getConnectedYoutubeAccountService(req.user._id)
    res.status(200).json({
        scuccess:true,
        message:"connected youtube accounts fetched successfully",
        data:accounts
    })
})


export const getConnectedYouTubeChannel = asyncHandler(async(req,res,next) => {
    const {accountId} = req.params;
    const channelDetails = await getConnectedYouTubeChannelDetails(accountId, req.user._id)

    res.status(200).json({
        success:true,
        message:"Youtube Channle details fetched successfully",
        data: channelDetails
    })

})


export const getYoutubeVidoes = asyncHandler( async (req,res,next) => {
    const {accountId} = req.params
    const pageToken = req.query.pageToken || null
    const vidoes = await getYoutubeVideoService( accountId, req.user._id, pageToken)

    return res.status(200).json({
        success: true,
        message: "YouTube Vidoes Feteched successfully",
        data:vidoes
    })
})

export const getYoutubeVideoDetails = asyncHandler( async (req, res, next) => {
    const {accountId, videoId} = req.params;

    const videoDetails = await getYoutubeVideoDetailService(accountId, req.user._id, videoId)

    return res.status(200).json({
        success: true,
        message: "Video details fetched succesfully",
        data: videoDetails
    })

})