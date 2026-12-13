import { body } from "express-validator";

export const validateAdminUserUpdation = [
    body().custom((value) => {
        const allowedFileds = ["name", "role", 'isActive']

        const receivedFields = Object.keys(value ?? {})

        if(receivedFields.length === 0){
            throw new Error("At least one filed is requried")
        }

        const unSupportedFields = receivedFields.filter(
            (fields) => !allowedFileds.includes(fields)
        )

        if(unSupportedFields.length > 0){
            throw new Error(`Unsupported Fields ${unSupportedFields.join(",")}`)
        }
        return true;
    }),

    body("name")
    .optional()
    .isString()
    .withMessage("Name must be a string")
    .trim()
    .notEmpty()
    .withMessage("Name cannot be empty")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("role")
    .optional()
    .isIn(["user", "admin"])
    .withMessage("Role must be either user or admin"),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("isActive must be a boolean"),


]