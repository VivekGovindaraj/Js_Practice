import { Router } from "express";
import { protect } from "../middlewares/authMidldleware.js";
import { authorize } from "../middlewares/rolesMiddleware.js";
import { deleteUserByAdmin, getAllUser, getDeletedUsers,
         getInActiveUsers,getActiveUsers, getUser, restoreDeletedUserByAdmin, updateUserbyAdmin, 
        getUserStats,
        getUserActivityStats,
        getUserActiveSession,
        revokeUserSession,
        revokeAllUserSessions} from "../controllers/adminController.js";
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
.get("/users/statics", protect, authorize("admin"), getUserStats)
.get("/users/activityStats" , protect, authorize("admin"), getUserActivityStats)
.get("/user/:id/sessions", protect, authorize("admin"), getUserActiveSession)
.delete('/user/:id/session/:sessionId', protect, authorize("admin"), revokeUserSession)
.patch('/user/:id/revokeSessions', protect, authorize("admin"), revokeAllUserSessions) // one user's all sessions
export default routes;