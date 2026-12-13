import Session from "../models/Session.js";
import User from "../models/User.js";
import ErrorHandler from "../utils/errorHandler.js";
import { comparePassword, hashPassword } from "../utils/password.js";

export const updateUserService = async (userID, updateData) => {

    const user = await User.findById(userID)

    if(!user){
        throw new ErrorHandler(404, "User Not found")
    }

    if(!user.isActive){
         throw new ErrorHandler(403, "Your account is InActive.");
    }

    user.name = updateData?.name

    await user.save()
    return user
}

export const changePasswordService =  async (userId,currentPassword, newPassword) => {

    const user = await User.findById(userId).select('+password')

    if(!user){
        throw new ErrorHandler(404, "User Not Found")
    }

    if(!user.isActive){
         throw new ErrorHandler(403, "Your account is InActive.");
    }
    const isCurrentPasswordMatched = await comparePassword(currentPassword, user.password)

    if(!isCurrentPasswordMatched){
        throw new ErrorHandler(400, 'current password is incorrrect')
    }
    
    const hashedPassword =await hashPassword(newPassword);
    
    user.password = hashedPassword;
    await user.save();

    await Session.updateMany({
        user:user._id,
        revokedAt:null,

    },{
        $set :{
             revokedAt:new Date(),
        }
    })


    return true;
}

export const deActivateAccountService = async (userId,currentPassword, ) => {

    const user = await User.findById(userId).select('+password');

    if(!user){
        throw new Error(404, 'User Not Found')
    }

    if(!user.isActive){
        throw new ErrorHandler(400, 'Account  is already InAcitve')
    }

    const isPasswordMatched = await comparePassword(currentPassword, user.password)
    if(!isPasswordMatched){
        throw new ErrorHandler(401, 'Password is incorrect')
    }
    user.isActive = false
    await user.save()

    await Session.updateMany({
        user: user._id,
        revokedAt:null
    },{
        $set:{
            revokedAt:new Date()
        }
    })

    return true;

}