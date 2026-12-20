import crypto  from 'crypto';
import OAuthTransaction from '../models/OAuthTransaction.js';
import googleOAuthClient from '../config/googleOAuth.js';
import ErrorHandler from '../utils/errorHandler.js';


export const generatePKCE = () => {
    const codeVerifier = crypto.randomBytes(32).toString('base64url');
    const codeChallenge = crypto.createHash('sha256').update(codeVerifier).digest("base64url")

    return {
        codeVerifier,
        codeChallenge
    }
}

export const generateGoogleAuthUrl = async(userId)=> {

    const state = crypto.randomBytes(32).toString('base64url')
   const stateHash = crypto.createHash("sha256").update(state).digest("base64url");

    const {codeVerifier, codeChallenge} = generatePKCE();

    await OAuthTransaction.create({
        user: userId,
        stateHash: stateHash,
        codeVerifier,
        expiresAt: new Date( Date.now() + 10 * 60 * 1000)
    })

    const authurl = googleOAuthClient.generateAuthUrl({
        access_type : "offline",
        prompt:"consent",
        scope: [
            "https://www.googleapis.com/auth/youtube.readonly",
            "https://www.googleapis.com/auth/yt-analytics.readonly"
        ],
        state,
        code_challenge: codeChallenge,
        code_challenge_method:"S256"
    })

    return authurl

}

export const validateGoogleOAuthState = async(state) => {

    if(!state){
       throw new ErrorHandler(400, "OAuth state is required.");
    }

    const stateHash = crypto.createHash("sha256").update(state).digest('base64url')

    const transaction = await OAuthTransaction.findOneAndDelete({
        stateHash,
        expiresAt: {$gt : new Date()}
    })

    if(!transaction){
        throw new ErrorHandler(400, "Invalid or expired OAuth State")
    }

    return transaction;
}

export const exchangeGoogleCode = async (code, codeVerifier) => {

    if(!code || !codeVerifier){
        throw new ErrorHandler(400, "Authorization code and code verifier are requried")
    }

   const { tokens } = await googleOAuthClient.getToken({
    code,
    codeVerifier,
    });


    return tokens
}

export const handleGoogleOAuthCallback = async (code,state) => {
    const transaction = await validateGoogleOAuthState(state)
     const tokens = await exchangeGoogleCode(code, transaction.codeVerifier)

     return {
        userId: transaction.user,
        tokens
     }
}