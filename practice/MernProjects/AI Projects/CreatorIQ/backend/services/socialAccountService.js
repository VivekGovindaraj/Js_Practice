import SocialAccount from "../models/SocialAccounts.js";
import ErrorHandler from "../utils/errorHandler.js";
import { encryptToken } from "../utils/tokenEncryption.js";

export const saveYouTubeAccountService = async (userId, channelDetails, tokens) => {

    if (!tokens?.access_token) {
    throw new ErrorHandler(400, "Google access token is missing.");
  }

  let account = await SocialAccount.findOne({
    userId,
    platform: "youtube",
    platformAccountId: channelDetails.platformAccountId,
  });

  if (!account) {
    account = new SocialAccount({
      userId,
      platform: "youtube",
      platformAccountId: channelDetails.platformAccountId,
    });
  }

  account.accountName = channelDetails.accountName;
  account.userName = channelDetails.userName;
  account.accessToken = encryptToken(tokens.access_token);

  account.tokenExpiresAt = tokens.expiry_date
    ? new Date(tokens.expiry_date)
    : null;

  account.scopes = tokens.scope ? tokens.scope.split(" ") : [];
  account.status = "connected";
  account.connectedAt = new Date();

  if (tokens.refresh_token) {
    account.refreshToken = encryptToken(tokens.refresh_token);
  }

  await account.save();

  return account;
}


export const getConnectedYoutubeAccountService = async(userId,accountId) => {
  const accounts = await SocialAccount.
          findOne({userId, platform:"youtube", status:"connected", }).select("_id accontName userName platformAccountId status connectedAt ")

  if(!accounts){
    throw new ErrorHandler(404, "No connected youtne channel found for the user . please conect youtbe channel first")

  }
  return accounts
}