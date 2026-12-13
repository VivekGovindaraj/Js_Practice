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

    if (session.user.deletedAt) {
    throw new ErrorHandler(403, "Your account has been deleted.");
    }

    if(!session.user.isActive){
         throw new ErrorHandler(403, "Your account is InActive.");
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



export const logoutUser = async(refreshToken) => {

    if(!refreshToken){
        throw new ErrorHandler(401, 'RefreshToken requried')
    }

    let decode;

    try {
        decode = verifyRefreshToken(refreshToken)
    } catch{
        throw new ErrorHandler(401, 'Invalid or expired refresh token')
    }
    const refreshTokenHash = hashRefreshToken(refreshToken)
    const session =await Session.findOneAndUpdate({
        user: decode.id,
        refreshTokenHash,
        revokedAt: null,
        expiresAt: {$gt : new Date()}
    },
    {
        $set : {
            revokedAt: new Date()
        }
    },{
        returnDocument:true
    }
    )


    if(!session){
        throw new ErrorHandler(401, 'Invalid or Expired session')
    }

    return {
        success:true
    }
}