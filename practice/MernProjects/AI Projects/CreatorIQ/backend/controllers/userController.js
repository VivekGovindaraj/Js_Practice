import { changePasswordService, deActivateAccountService, updateUserService } from "../services/userService.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getProfile = asyncHandler( async (req, res, next) => {

    return res.status(200).json({
        success:true,
        message: "User Profile Fetched Succesfully",
        data: req.user
    })
})


export const updateProfile = asyncHandler( async (req,res,next) => {

    const updatedUser =await updateUserService(req.user._id, req.body)

    return res.status(200).json({
        success:true,
        message: "User profile data updated successfully",
        data:updatedUser
    })
})

export const changePassword = asyncHandler ( async (req,res,next) => {
    const {currentPassword, newPassword} = req.body

    await changePasswordService(req.user._id, currentPassword, newPassword )

    res.status(200).json({
        success:true,
        message: "Password changed successfully. Please login again"
    })
})

export const deActivateAccount = asyncHandler (async (req,res,next) => {

    const {currentPassword} = req.body

    await deActivateAccountService(req.user._id,currentPassword);

    res.status(200).status({
        success:true,
        message: "Account De-Activated Succefully"
    })
})