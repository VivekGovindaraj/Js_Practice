import api from './api';

export const getConnectedYoutubeAccounts = async() => {
    const response = await api.get("/social/youtube/connected-accounts");
    return response.data;
}
export const getVideoDetails = async (accountId, videoId) => {

   const response = await api.get( `/youtube/:accountId/video/:videoId`)

   return response.data

}