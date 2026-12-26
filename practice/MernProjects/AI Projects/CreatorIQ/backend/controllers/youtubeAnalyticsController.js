import { getYoutubeChannelAnalyticsService, getYoutubeVideoAnalyticsService } from "../services/youtubeAnalyticsService.js";
import asyncHandler from "../utils/asyncHandler.js";
import ErrorHandler from "../utils/errorHandler.js";

export const getYoutubeChannelAnalytics = asyncHandler( async (req, res, next) => {

    const {accountId} = req.params
    const {days =30} = req.query

    const analytics = await getYoutubeChannelAnalyticsService(accountId, req.user._id,Number(days))

    return res.status(200).json({
        success: true,
        message: "YouTube Analytics fetched successfully",
        data: analytics
    })
})

export const getYoutubeVideoAnalytics = asyncHandler( async (req,res,next) => {
    const {accountId} = req.params;
    const days = Number(req.query.days ?? 30);
    const{videoId} = req.params;

    const analytics = await getYoutubeVideoAnalyticsService(accountId, req.user._id, videoId, days)

    return res.status(200).json({
        success:true,
        message: "Video Analytics fetched successfully",
        data: analytics
    })
})