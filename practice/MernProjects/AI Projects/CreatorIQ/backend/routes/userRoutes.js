import { Router } from "express";
import { protect } from "../middlewares/authMidldleware.js";
import { changePassword, deActivateAccount, getProfile, updateProfile } from "../controllers/userController.js";
import { validateUpdateProfile , validateChangePassword, validateDeActivationAccount} from "../validators/userValidators.js";
import validator from "../middlewares/validate.js";

const router = Router();

router
.get('/profile', protect, getProfile)
.patch('/updateProfile', protect, validateUpdateProfile, validator, updateProfile)
.patch('/changePassword', protect, validateChangePassword, validator, changePassword)
.patch('/deActivateAccount', protect, validateDeActivationAccount, validator, deActivateAccount)

export default router;