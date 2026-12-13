import User from "../models/User.js";
import ErrorHandler from "../utils/errorHandler.js";
import { verfiyAccessToken } from "../utils/token.js";

export const protect = async (req, res, next) => {

    const accessToken = req.cookies?.accessToken

    if(!accessToken){
        throw new ErrorHandler(401, 'Authenication Requried.. Please login')
    }
    
    let decode;

    try{
        decode = verfiyAccessToken(accessToken)
    }
    catch{
        throw new ErrorHandler(401, 'Invalid or Expired Access Token. Please login..' )
    }

   
    let user = await User.findById(decode.id)
    
    if(!user){
        throw new  ErrorHandler(401,'User Not Found, Please login')
    }

    if(!user.isActive){
        throw new ErrorHandler(403, 'Your Account is InActive. Please contact support.')
    }
    if (user.deletedAt) {
    throw new ErrorHandler(403, "Your account has been deleted.");
    }

    req.user = user

    next();
}