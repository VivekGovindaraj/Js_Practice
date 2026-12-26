import ErrorHandler from "../utils/errorHandler.js";
import { getYouTubeClient } from "../utils/youtubeClient.js";
import { getValidGoogleAccessTokenService } from "./googleTokenService.js";


export const getYouTubeChannelDetails = async (accessToken) =>{

    const youtube = getYouTubeClient(accessToken)

    const response = await youtube.channels.list({
        part :["snippet", "statistics"],
        mine:true,

    })


    const channel = response.data.items?.[0];

    if(!channel){
       throw new ErrorHandler(404, "Channel Not Found");
    }

    return {
        platformAccountId: channel.id,
        accountName: channel.snippet.title,
        userName:channel.snippet.customUrl || channel.id,
        statistics: {
            viewCount:channel.statistics.viewCount,
            subscriberCount: channel.statistics.subscriberCount,
            videoCount: channel.statistics.videoCount
        }
    }
}


export const getConnectedYouTubeChannelDetails = async (accountId,userId) => {
    const accessToken = await getValidGoogleAccessTokenService(accountId, userId)

    return getYouTubeChannelDetails(accessToken)
}


export const getYoutubeVideoService = async (accountId, userId, pageToken= null) => {
    
    if(pageToken !== null && typeof pageToken !== "string"){
        throw new ErrorHandler(400, "Invalid Page Token")
    }

    const accessToken = await getValidGoogleAccessTokenService(accountId, userId);
    const youtube = getYouTubeClient(accessToken);

   let channelResponse;

        try {
            channelResponse = await youtube.channels.list({
                part: ["contentDetails"],
                mine: true
            });
        } catch (err) {
            console.log("YouTube API error:", err.response?.data || err.message);
            throw err;
        }

    const uploadPlaylistId = channelResponse.data.items?.[0].contentDetails?.relatedPlaylists?.uploads;
    if(!uploadPlaylistId){
        throw new ErrorHandler(404, "Uploads playlist not found")
    }

    const videosResponse = await youtube.playlistItems.list({
        part: ["snippet", "contentDetails"],
        playlistId: uploadPlaylistId,
        maxResults:50,
        ...(pageToken && {pageToken})
    })

    const vidoes = videosResponse.data.items.map((item) => ({
    videoId: item.contentDetails.videoId,
    title: item.snippet.title,
    description: item.snippet.description,
    thumbnail: item.snippet.thumbnails.high?.url ||
               item.snippet.thumbnails.default?.url,
    publishedAt: item.contentDetails.videoPublishedAt
    }));

    return {
        totalVidoes: vidoes.length,
        vidoes,
        nextPageToken: videosResponse.data.nextPageToken || null
    }
}

export const getYoutubeVideoDetailService = async (accountId, userId, videoId) => {
    if( !videoId || typeof videoId != "string" || !videoId.trim()){
        throw new ErrorHandler(400, "Valid YouTube video ID is require")
    }
    const accessToken = await getValidGoogleAccessTokenService(accountId, userId)
    const youtube = getYouTubeClient(accessToken)

    const response = await youtube.videos?.list({
        part: ["snippet", "statistics", "contentDetails", "status"],
        id: [videoId]
    })

    const video = response.data.items?.[0];
    if(!video){
        throw new ErrorHandler(404, "Youtube video not found")
    }

    return {
        videoId: video.id,
        channelId: video.snippet?.channelId,
        title: video.snippet?.title,
        description:video.snippet?.description,
        thumbnail: video.snippet?.thumbnails?.high?.url ||
                    video.snippet?.thumbnails?.default?.url,
        publishedAt:video.snippet?.publishedAt,
        duration: video.contentDetails?.duration,
        privacyStatus: video.status?.privacyStatus,
        statistics:{
           view: video.statistics?.viewCount || 0,
           likes: video.statistics?.likeCount || 0,
           comments: video.statistics?.commentCount || 0

        } 

    }
}