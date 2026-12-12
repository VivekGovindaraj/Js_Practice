import {Router} from 'express';
import { register, login, getprofile } from '../controllers/authController.js';
import {registerUserValidator, loginUserValidator} from '../validators/authValidators.js'
import validator from '../middlewares/validate.js';
import { protect } from '../middlewares/authMidldleware.js';



const router = Router();

router
.get('/profile', protect, getprofile)
.post('/register',registerUserValidator, validator, register)
.post('/login', loginUserValidator, validator, login)




export default router;