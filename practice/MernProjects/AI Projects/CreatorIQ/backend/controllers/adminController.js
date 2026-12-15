import { getUserService,  getAllUserService, 
     getInActiveUsersService, getActiveUsersService,  getDeletedUsersService, deleteUserByAdminService,
     restoreDeletedUserService, updateUserByAdminService, 
     getUserStatsService,
     getUserActivityStatsService,
     getUserAcitveSessionService,
     revokeUserSessionService,
     revokeAllUserSessionsService} from "../services/adminService.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getAllUser = asyncHandler(async (req,res, next) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
   const users = await getAllUserService(page, limit);

    res.status(200).json({
        success:true,
        messsage: "Users Fetched Successfully",
        results:users.length,
        data:users,
        pagination :{
            totalUsers: users?.totalUsers,
            totalPages : users?.totalPages,
            currentPage: users?.currentPage,
            hasNextPage: users?.hasNextPage,
            hasPreviousPage:users?.hasPreviousPage
        }
    })

})

export const getUser = asyncHandler(async(req,res,next) => {

      const user = await getUserService(req.params.id)

        res.status(200).json({
            success:true,
            messsage:"User Fetch Successfully",
            data:user
        })
})

export const updateUserbyAdmin = asyncHandler(async(req, res, next) => {

    const updatedUser = await updateUserByAdminService(req.params.id, req.body, req.user._id);

    res.status(200).json({
        success:true,
        message:"User Updated Succesfully",
        data: updatedUser
    })
})

export const deleteUserByAdmin = asyncHandler(async (req, res, next) => {
    const deletedUser = await deleteUserByAdminService(req.params.id,req.user._id);

    res.status(200).json({
        success:true,
        message: "User Deactivated Successfully",
        data: deletedUser
    })
})

export const restoreDeletedUserByAdmin = asyncHandler(async (req,res,next) => {

    const restoredUser = await restoreDeletedUserService(req.params.id, req.user._id);

    res.status(200).json({
        success:true,
        message: "User restored Succesfully.",
        data: restoredUser
    })
})


export const getDeletedUsers = asyncHandler (async(req, res, next) => {

   const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

    const deletedUsers = await getDeletedUsersService(page, limit)

    res.status(200).json({
        success:true,
        message: "Deleted Users fetched Succefully",
        results: deletedUsers.length,
        data: deletedUsers,
        pagination :{
            totalUsers: deletedUsers?.totalUsers,
            totalPages : deletedUsers?.totalPages,
            currentPage: deletedUsers?.currentPage,
            hasNextPage: deletedUsers?.hasNextPage,
            hasPreviousPage:deletedUsers?.hasPreviousPage
        }
    })
})

export const getInActiveUsers = asyncHandler(async (req,res,next) => {

    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    const inActiveUsers = await getInActiveUsersService(page,limit)

    res.status(200).json({
        success:true,
        message:"InAcitve Users fetched succesfully",
        results: inActiveUsers.users.length,
        data:inActiveUsers,
        pagination:{
            totalUsers:inActiveUsers?.totalUsers,
            totalPages:inActiveUsers?.totalPages,
            currentPage:inActiveUsers?.currentPage,
            hasNextPage:inActiveUsers?.hasNextPage,
            hasPreviousPage:inActiveUsers?.hasPreviousPage

        }
    })

})


export const getActiveUsers = asyncHandler(async (req,res,next) => {

    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    const activeUsers = await getActiveUsersService(page,limit)

    res.status(200).json({
        success:true,
        message:"Acitve Users fetched succesfully",
        results: activeUsers.users.length,
        data:activeUsers,
        pagination:{
            totalUsers:activeUsers?.totalUsers,
            totalPages:activeUsers?.totalPages,
            currentPage:activeUsers?.currentPage,
            hasNextPage:activeUsers?.hasNextPage,
            hasPreviousPage:activeUsers?.hasPreviousPage

        }
    })

})

export const getUserStats = asyncHandler( async(req,res,next) => {
    const  stats = await getUserStatsService();

    return res.status(200).json({
        success:true,
        message:"User Stats Fetched Successfully",
        data:stats
    })
})

export const getUserActivityStats = asyncHandler(async(req,res,next) => {
    const stats = await getUserActivityStatsService()

    res.status(200).json({
        success:true,
        message:"Users Activity Stats Fetched Successfully",
        data:stats
    })
})

export const getUserActiveSession = asyncHandler(async (req, res,next) => {

    const session = await getUserAcitveSessionService(req.params.id)

    res.status(200).json({
        success:true,
        message:"User Active Session fetched succesfully",
        results: session.length,
        data: session
    })
})

export  const revokeUserSession = asyncHandler(async(req, res,next) => {

    const session = await revokeUserSessionService(req.params.id, req.params.sessionId)

    res.status(200).json({
        success:true,
        message:"User Session revoked Succesfully",
        data: session
    })
})

export const revokeAllUserSessions = asyncHandler(async (req,res,next) => {

    const results = await revokeAllUserSessionsService(req.params.id)

    res.status(200).json({
        success:true,
        message:"User's All sessions revoked Succesfully.",
        data:results
    })
})