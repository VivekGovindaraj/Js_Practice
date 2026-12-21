import { OAuth2Client } from "google-auth-library";
import SocialAccount from "../models/SocialAccounts.js";
import ErrorHandler from "../utils/errorHandler.js";
import { encryptToken, decryptToken } from "../utils/tokenEncryption.js";


export const refreshGoogleAccessToken = async (accountId, userId) => {
    const account = await SocialAccount.findOne({
        _id:accountId,
        userId
    }).select("+refreshToken");

    if(!account){
        throw new ErrorHandler(404, "Connected Social account not found")
    }

    if(!account.refreshToken){
        throw new ErrorHandler(400, "Google refresh token is not available. Please reconnect your account.")
    }

    const decryptedRefreshToken = decryptToken(account.refreshToken)

    const googleOAuthClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
    );

    googleOAuthClient.setCredentials({
    refresh_token: decryptedRefreshToken
    });

    let token;

    try {
        const response = await googleOAuthClient.getAccessToken();
        token = response.token;
    } catch (error) {
        const googleError = error.response?.data?.error;

        if (googleError === "invalid_grant") {
            account.status = "reconnect_required";
            await account.save();
        }

        throw new ErrorHandler(
        401,
        "Unable to refresh Google access token. Please try again or reconnect your account."
        );
    }

    if (!token) {
        throw new ErrorHandler(
        400,
        "Google did not return a new access token."
        );
    }
    account.accessToken = encryptToken(token)

    account.tokenExpiresAt = googleOAuthClient.credentials.expiry_date
                            ? new Date(googleOAuthClient.credentials.expiry_date)
                            : null; 
   

   await account.save();

    return account;

}


export const getValidGoogleAccessTokenService = async(accountId, userId) => {
    const account = await SocialAccount.findOne({
        _id:accountId,
        userId,
    }).select('+accessToken');

    if(!account){
        throw new ErrorHandler(404, "Connected social account not found")
    }

    if(account.status !== "connected"){
        throw new ErrorHandler(400, "YouTube account is not connected. Please reconnect your account.")
    }
    const isTokenExpired =
    !account.tokenExpiresAt ||
    account.tokenExpiresAt.getTime() <= Date.now() + 5 * 60 * 1000;
    if(isTokenExpired){
        const updatedAccount = await refreshGoogleAccessToken(accountId, userId)

        return decryptToken(updatedAccount.accessToken)
    }

    return decryptToken(account.accessToken)

}