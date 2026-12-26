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
    
    if(!pageToken !== null && typeof pageToken !== "String"){
        throw new ErrorHandler(400, "Invalid Page Token")
    }

    const accessToken = getValidGoogleAccessTokenService(accountId, userId);
    const youtube = getYouTubeClient(accessToken);

    const channelResponse = await youtube.channels.list({
        part: ["contentDetails"],
        mine: true
    })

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