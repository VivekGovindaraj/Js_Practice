import ErrorHandler from "../utils/errorHandler.js";

export const authorize = (...allowedRoles) => {
    return (req, res, next) => {

        if(!req.user){
            throw new ErrorHandler(401, "Authencation Requried.. Plesase login first")
        }

        if(!allowedRoles.includes(req.user.role)){
            throw new ErrorHandler(403, 'You dont have permission to perform this action')
        }

        next();
    }
}