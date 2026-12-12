import {Router} from 'express';
import { register, login } from '../controllers/authController.js';
import {registerUserValidator, loginUserValidator} from '../validators/authValidators.js'
import validator from '../middlewares/validate.js';



const router = Router();

router
.post('/register',registerUserValidator, validator, register)
.post('/login', loginUserValidator, validator, login)


export default router;