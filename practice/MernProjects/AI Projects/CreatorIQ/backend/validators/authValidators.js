import {body} from 'express-validator'
export const registerUserValidator = [
    body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is Required")
    .isLength({min:2, max:50})
    .withMessage("Name Must be  2 to 50 characters"),

    body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter valid email id")
    .normalizeEmail(),

    body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is  requiried")
    .isLength({min:8})
    .withMessage("Password must be  atleaset 8 characters long")

]


export const loginUserValidator = [
    body('email')
    .trim()
    .notEmpty()
    .withMessage('User Email ID is requreid')
    .isEmail()
    .withMessage("Please enter valid email id"),

    body('password')
    .notEmpty()
    .withMessage('Password id requried')
    

]