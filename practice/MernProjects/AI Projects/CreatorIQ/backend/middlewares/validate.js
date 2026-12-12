import { validationResult } from "express-validator";
import ErrorHandler from "../utils/errorHandler.js";


const validator = (req, res, next) => {
 const errors = validationResult(req)

 if(!errors.isEmpty()){
     const extractedErrors = errors.array().map((error) => ({
        field: error.path || error.type || "unknown",
        message: error.msg,
        }));

        return next( new ErrorHandler(422, 'Validation error', extractedErrors))
    }
next();

}

export default validator;