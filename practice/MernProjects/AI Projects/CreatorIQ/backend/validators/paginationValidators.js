import {query} from 'express-validator'
export const validatePagination = [
    query("page")
    .optional()
    .isInt({min:1})
    .withMessage("Page must be positive integer"),

    query("limit")
    .optional()
    .isInt({min:1,max:100})
    .withMessage("Limit between 1 to 100")

]