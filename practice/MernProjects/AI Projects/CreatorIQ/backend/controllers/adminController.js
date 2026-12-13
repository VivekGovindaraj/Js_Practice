import { deleteUserByAdminService, getAllUserService, getUserService, updateUserByAdminService } from "../services/adminService.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getAllUser = asyncHandler(async (req,res, next) => {

   const users = await getAllUserService();

    res.status(200).json({
        success:true,
        messsage: "Users Fetched Successfully",
        results:users.length,
        data:users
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