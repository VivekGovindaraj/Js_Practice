import {Router} from 'express';
import { register, login} from '../controllers/authController.js';
import {registerUserValidator, loginUserValidator} from '../validators/authValidators.js'
import validator from '../middlewares/validate.js';
import { protect } from '../middlewares/authMidldleware.js';
import { authorize } from '../middlewares/rolesMiddleware.js';



const router = Router();

router
.post('/register',registerUserValidator, validator, register)
.post('/login', loginUserValidator, validator, login)
.get('/admin' , protect, authorize("admin"), (req,res, next) => {
    res.json({
        success:true,
        message:"Wlcome Admin"
    })
})




export default router;