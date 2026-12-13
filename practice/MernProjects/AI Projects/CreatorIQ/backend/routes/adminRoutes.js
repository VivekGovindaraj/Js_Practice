import { Router } from "express";
import { protect } from "../middlewares/authMidldleware.js";
import { authorize } from "../middlewares/rolesMiddleware.js";
import { deleteUserByAdmin, getAllUser, getUser, updateUserbyAdmin } from "../controllers/adminController.js";
import {validateAdminUserUpdation } from '../validators/adminValidators.js'
import validator from "../middlewares/validate.js";
import router from "./authRouter.js";

const routes = Router();
routes
.get('/users' , protect, authorize("admin"), getAllUser)
.get('/user/:id', protect,authorize("admin"), getUser)
.patch('/user/:id', protect,authorize("admin"), validateAdminUserUpdation, validator, updateUserbyAdmin)
.delete('/user/:id', protect, authorize("admin"), deleteUserByAdmin)
export default routes;