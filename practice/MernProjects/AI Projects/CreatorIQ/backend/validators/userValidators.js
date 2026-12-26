import { body } from "express-validator";

export const validateUpdateProfile = [
    body().custom((value) => {
    const allowedFields = ["name"];
    const receivedFields = Object.keys(value ?? {});

    if (receivedFields.length === 0) {
        throw new Error("At least one field is required");
    }

    const unsupportedFields = receivedFields.filter(
        (field) => !allowedFields.includes(field)
    );

    if (unsupportedFields.length > 0) {
        throw new Error(
        `Unsupported fields: ${unsupportedFields.join(", ")}`
        );
    }

    return true;
    }),

    body("name")
    .optional()
    .isString()
    .withMessage("Name must be String.")
    .trim()
    .notEmpty()
    .withMessage("Name cannot  be empyt")
    .isLength({min:2,max:50})
    .withMessage("Name must be between 2 to 50 characters")
]


export const validateChangePassword = [
    body('currentPassword')
    .notEmpty()
    .withMessage('Current password is requried'),

    body('newPassword')
    .notEmpty()
    .withMessage('New Password is Required')
    .isLength({min:8})
    .withMessage("New Password length minimum 8 characters requried"),

    body("confirmPassword")
    .notEmpty()
    .withMessage("Confirm password is requried")
    .custom( (value, {req}) => {
        if(value !== req.body.newPassword){
            throw new Error("Passwords do not match")
        }

        return true
    })

]

export const validateDeActivationAccount = [
    body('currentPassword')
    .notEmpty()
    .withMessage('Current Password is requried')
]

