import Session from "../models/Session.js";
import User from "../models/User.js";
import ErrorHandler from "../utils/errorHandler.js";


export const getAllUserService = async (page,limit) => {
    const skip = (page -1) * limit;
    const filter = {
    deletedAt: null
    };


    const [users, totalUsers] = await Promise.all([
        User.find(filter).select('-password').sort({createdAt: -1}).skip(skip).limit(limit),
        User.countDocuments(filter)
    ] )


    const totalPages = Math.ceil(totalUsers/limit)

    if(!users){
        throw new ErrorHandler(404, 'No Users available')
    }

    return {
        users,
        totalUsers,
        totalPages,
        currentPage: page,
        hasNextPage : page < totalPages,
        hasPreviousPage: page > 1

    };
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

export const restoreDeletedUserService = async (userId, adminId) => {
   const user = await User.findById(userId);

    if(!user || !user.deletedAt){
        throw new ErrorHandler(404, 'Deleted User  Not found.')
    }

    if(user._id.toString() === adminId.toString()){
        throw new ErrorHandler(403, "You cannot update your own account")
    }

    user.isActive = true;
    user.deletedAt = null;

    await user.save();

    return user;
}


export const getDeletedUsersService = async(page, limit) => {

    const skip = (page - 1) * limit;
    const filter = {
        deletedAt: { $ne: null }
    }
      const [users, totalUsers] = await Promise.all([ 
        User.find(filter).select("-password").sort({createdAt:-1}).skip(skip).limit(limit),
        User.countDocuments(filter)
    ])
      
     const totalPages = Math.ceil( totalUsers/limit)

     if(!users){
        throw new ErrorHandler(404, "No delted users found")
     }

    return { 
        users,
        totalUsers,
        totalPages,
        currentPage:page,
        hasNextPage : page < totalPages,
        hasPreviousPage: page > 1

    }

}

export const getInActiveUsersService = async (page,limit) => {

    const skip = (page -1) * limit;
     const filter = {
        isActive:false,
        deletedAt:null
    }

    const [users, totalUsers] = await Promise.all([
        User.find(filter).select("-password").sort({createdAt:-1}).skip(skip).limit(limit),
        User.countDocuments(filter)
    ])

    if(users.length===0 ){
        throw new ErrorHandler(404, "No Inactive Users")
    }
    const totalPages = Math.ceil(totalUsers/limit)

    return {
        users,
        totalUsers,
        totalPages,
        currentPage:page,
        hasNextPage : page < totalPages,
        hasPreviousPage: page> 1
    }
}

export const getActiveUsersService = async (page,limit) => {

    const skip = (page -1) * limit;
     const filter = {
        isActive:true,
        deletedAt:null
    }

    const [users, totalUsers] = await Promise.all([
        User.find(filter).select("-password").sort({createdAt:-1}).skip(skip).limit(limit),
        User.countDocuments(filter)
    ])

    if(users.length===0 ){
        throw new ErrorHandler(404, "No Active Users")
    }
    const totalPages = Math.ceil(totalUsers/limit)

    return {
        users,
        totalUsers,
        totalPages,
        currentPage:page,
        hasNextPage : page < totalPages,
        hasPreviousPage: page> 1
    }
}