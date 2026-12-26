import {google} from 'googleapis';

export  const getYouTubeClient = (accessToken) => {
    const OAuth2Client = new google.auth.OAuth2();

    OAuth2Client.setCredentials({
        access_token:accessToken
    })
   
    return google.youtube({
        version:"v3",
        auth:OAuth2Client
    })

}