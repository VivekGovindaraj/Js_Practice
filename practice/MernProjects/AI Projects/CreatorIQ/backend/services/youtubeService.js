import ErrorHandler from "../utils/errorHandler.js";
import { getYouTubeClient } from "../utils/youtubeClient.js";
import { getValidGoogleAccessTokenService } from "./googleTokenService.js";


export const getYouTubeChannelDetails = async (accessToken) =>{

    const youtube = getYouTubeClient(accessToken)

    const response = await youtube.channels.list({
        part :["snippet"],
        mine:true,

    })


    const channel = response.data.items?.[0];

    if(!channel){
       throw new ErrorHandler(404, "Channel Not Found");
    }

    return {
        platformAccountId: channel.id,
        accountName: channel.snippet.title,
        userName:channel.snippet.customUrl || channel.id
    }
}


export const getConnectedYouTubeChannelDetails = async (accountId,userId) => {
    const accessToken = await getValidGoogleAccessTokenService(accountId, userId)

    return getYouTubeChannelDetails(accessToken)
}