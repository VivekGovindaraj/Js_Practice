import {google} from 'googleapis';
import { getValidGoogleAccessTokenService } from "./googleTokenService.js";
import { response } from 'express';

export const getYouTubeAnalyticsClient = (accessToken) => {

    const auth = new google.auth.OAuth2();

    auth.setCredentials({
        access_token:accessToken
    })

    return google.youtubeAnalytics({
        version: "v2",
        auth
    })
}

const formatAnalyticsResponse = (response) => {
    const headers = response.data.columnHeaders;
    const values = response.data.rows?.[0] || [];
    
    const analytics = {};
    headers.forEach((header, index) => {
    analytics[header.name] = values[index] ?? 0;
    });

    return analytics;
}

export const getYoutubeChannelAnalyticsService = async (accountId, userId, days= 30) => {
    if (!Number.isInteger(days) || ![7, 30, 90].includes(days)) {
    throw new Error("Days must be 7, 30, or 90");
    }
    const accessToken = await getValidGoogleAccessTokenService(accountId, userId)

    const youtubeAnalytics = getYouTubeAnalyticsClient(accessToken)
    const endDate = new Date();
    const startDate = new Date(endDate);

    startDate.setDate(startDate.getDate() - days);

    const formatDate = (date) => date.toISOString().split("T")[0];

    const response = await  youtubeAnalytics.reports.query({
         ids: "channel==MINE",
        startDate: formatDate(startDate),
        endDate: formatDate(endDate),
        metrics: "views,estimatedMinutesWatched,averageViewDuration,subscribersGained,subscribersLost",
       
    })

    return formatAnalyticsResponse(response)

}

export const getYoutubeVideoAnalyticsService = async (accountId, userId, videoId, days=30) => {

    if(!Number.isInteger(days) || ![7,30,90].includes(days)){
         throw new Error("Days must be 7, 30, or 90");
    }

    if (!videoId || typeof videoId !== "string" || !videoId.trim()) {
    throw new Error("Valid YouTube video ID is required");
    }
    
    const accessToken = await getValidGoogleAccessTokenService(accountId, userId)

    const youtubeAnalytics  = getYouTubeAnalyticsClient(accessToken)

    const endDate = new Date();
    const startDate = new Date(endDate);

    startDate.setDate(startDate.getDate() - days);
    const formatDate = (date) => date.toISOString().split("T")[0];

    const response = await youtubeAnalytics.reports.query({
        ids:"channel==MINE",
        startDate: formatDate(startDate),
        endDate: formatDate(endDate),
        metrics: "views,estimatedMinutesWatched,averageViewDuration,likes,comments,shares",
        filters: `video==${videoId}`
    })

    return formatAnalyticsResponse(response)


}