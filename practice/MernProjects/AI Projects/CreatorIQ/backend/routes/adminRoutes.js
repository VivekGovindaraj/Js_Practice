import { Router } from "express";
import { protect } from "../middlewares/authMidldleware.js";
import { authorize } from "../middlewares/rolesMiddleware.js";
import { deleteUserByAdmin, getAllUser, getDeletedUsers,
         getInActiveUsers,getActiveUsers, getUser, restoreDeletedUserByAdmin, updateUserbyAdmin } from "../controllers/adminController.js";
import {validateAdminUserUpdation } from '../validators/adminValidators.js'
import validator from "../middlewares/validate.js";
import { validatePagination } from "../validators/paginationValidators.js";

const routes = Router();
routes
.get('/users' , protect, authorize("admin"), validatePagination, validator, getAllUser)
.get('/user/:id', protect,authorize("admin"), getUser)
.patch('/user/:id', protect,authorize("admin"), validateAdminUserUpdation, validator, updateUserbyAdmin)
.delete('/user/:id', protect, authorize("admin"), deleteUserByAdmin)
.patch('/user/:id/restore', protect, authorize("admin"), restoreDeletedUserByAdmin)
.get('/users/deleted', protect, authorize("admin"), validatePagination, validator, getDeletedUsers)
.get('/users/inactive', protect, authorize("admin"), validatePagination, validator, getInActiveUsers)
.get('/users/active', protect, authorize("admin"), validatePagination, validator, getActiveUsers)
export default routes;