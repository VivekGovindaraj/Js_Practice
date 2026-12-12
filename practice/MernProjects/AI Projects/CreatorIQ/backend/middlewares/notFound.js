import ErrorHandler from "../utils/errorHandler.js";

const notFound = (req, res, next) =>{
    next( new ErrorHandler(404, `Route Not Found ${req.originalUrl}`))
}

export default notFound