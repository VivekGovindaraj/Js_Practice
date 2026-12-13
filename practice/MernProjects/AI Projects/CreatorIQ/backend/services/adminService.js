import Session from "../models/Session.js";
import User from "../models/User.js";
import ErrorHandler from "../utils/errorHandler.js";


export const getAllUserService = async () => {
    const users = await User.find().select('-password')

    if(!users){
        throw new ErrorHandler(404, 'No Users available')
    }

    return users;
}

export const getUserService = async (userId) => {
    const user = await User.findById(userId).select("-password")
    if(!user){
        throw new ErrorHandler(404, "User Not Found")
    }
    return user;
}

export const updateUserByAdminService = async (userId, updateData, adminId) => {

     const user = await User.findById(userId).select("-password")

    if(!user){
        throw new ErrorHandler(404, 'User Not found')
    }

    const isUpdatingSelf = user._id.toString() === adminId.toString();

    if(isUpdatingSelf &&  (updateData.role !== undefined || updateData.isActive !== undefined)){
        throw new ErrorHandler( 403,"You cannot change your own role or account status.");
    }

    if (user.role === "admin" && user.isActive &&  (updateData.role === "user" || updateData.isActive === false)) {
        const activeAdminCount = await User.countDocuments({
            role: "admin",
            isActive: true,
        });

        if (activeAdminCount <= 1) {
            throw new ErrorHandler(
            403,
            "Cannot demote or deactivate the last active administrator."
            );
        }
        }

        if(updateData.name !== undefined){
            user.name = updateData.name
        }

        if(updateData.role !== undefined){
            user.role = updateData.role
        }

        if(updateData.isActive !== undefined){
            user.isActive = updateData.isActive
        }

        await user.save();


        if(updateData.isActive === false){
            await Session.updateMany({
                user :user._id,
                revokedAt:null
            },{
                $set:{
                    revokedAt : new Date()
                }
            })
        }

        return user
    
}

export const deleteUserByAdminService = async (userId, adminId) =>{

    const user = await User.findOne({_id:userId,deletedAt:null})

    if(!user){
        throw new ErrorHandler(404, 'User Not Found')
    }

   if (user._id.toString() === adminId.toString()) {
    throw new ErrorHandler(403, "You cannot delete your own account.");
  }

  if (user.role === "admin" && user.isActive) {
    const activeAdminCount = await User.countDocuments({
      role: "admin",
      isActive: true,
      deletedAt: null,
    });

        if(activeAdminCount <= 1){
            throw new ErrorHandler(403, 'Cannot delete the last active administrator')
        }
    }

     user.isActive = false,
     user.deletedAt = new Date();

        await user.save();

       await Session.updateMany(
        {
            user: user._id,
            revokedAt: null
        },
        {
            $set: {
            revokedAt: new Date()
            }
        }
        );

    return user;

}