import Session from "../models/Session.js";
import User from "../models/User.js";
import ErrorHandler from "../utils/errorHandler.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import { generateAccessToken, generateRefreshToken, hashRefreshToken } from "../utils/token.js";





export const registerUser = async(user) => {

    const existingUser = await User.findOne({email:user.email})

    if(existingUser){
        throw new ErrorHandler(409, "Email Already registered!")
    }

    const hashedPassword =await hashPassword(user.password)

    const newUser = User.create({
        name: user.name,
        email:user.email,
        password: hashedPassword
    })

    return newUser;
}

export const loginUser = async ({email,password}) => {

    if (!email || !password) {
        throw new ErrorHandler(400, "Email and password are required");
    } 
    const user = await User.findOne({email}).select('+password');

    if(!user){
        throw new ErrorHandler(401, 'Invalid User and password')
    }

    if (user.deletedAt) {
    throw new ErrorHandler(403, "Your account has been deleted.");
    }  
    if(!user.isActive){
        throw new ErrorHandler(403, 'Your Account is InActive. Please contact support.')
    }

    

    const isPasswordValid = await comparePassword(password, user.password)

    if(!isPasswordValid){
        throw new ErrorHandler(401, 'Invalid User and Password')
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    const hashedRefreshToken = hashRefreshToken(refreshToken)

    const expiresAt = new Date (
        Date.now() + 7 * 24 * 60 * 60 * 1000
    )


    await Session.create({
        user: user._id,
        refreshTokenHash: hashedRefreshToken,
        expiresAt
    }) 

    return {user, accessToken, refreshToken}

}