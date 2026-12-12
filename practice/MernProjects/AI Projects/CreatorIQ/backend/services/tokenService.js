import Session from "../models/Session.js";
import ErrorHandler from "../utils/errorHandler.js";
import { generateAccessToken ,generateRefreshToken, hashRefreshToken, verifyRefreshToken} from "../utils/token.js";


export const refreshUserToken = async (refreshToken) => {

    if(!refreshToken){
        throw new ErrorHandler( 401, 'Refresh token requried')
    }

    let decode;

    try {
        decode = verifyRefreshToken(refreshToken)
    }catch{
        throw new ErrorHandler(401, 'Invalid or expired refresh token')
    }

    const oldTokenHash = hashRefreshToken(refreshToken)

    const session = await Session.findOne({
        user:decode.id,
        refreshTokenHash: oldTokenHash,
        revokedAt:null,
        expiresAt:{$gt:new Date()}
    }).populate("user")


    if(!session || !session.user){
        throw new ErrorHandler(401, 'Invalid or expired session')
    }

    const newAccessToken = generateAccessToken(session.user)
    const newRefreshToken = generateRefreshToken(session.user)

    const newRefreshTokenHash = hashRefreshToken(newRefreshToken)
    const newRefreshTokenPayload = verifyRefreshToken(newRefreshToken)

    const updateSession = await Session.findOneAndUpdate({
        _id:session._id,
        refreshTokenHash: oldTokenHash,
        revokedAt:null,
        expiresAt: {$gt:new Date()}
    }, {
        $set : {
            refreshTokenHash: newRefreshTokenHash,
            expiresAt: new Date(newRefreshTokenPayload.exp * 1000)
        }
    },
     {
    returnDocument: "after",
  }
    );

    if(!updateSession){
        throw new ErrorHandler(401, "Refresh token already used or Session expired")
    }

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
    }

}