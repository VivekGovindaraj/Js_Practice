import ErrorHandler from "../utils/errorHandler";

const notFound = (req, res, next) =>{
    next( new ErrorHandler(404, `Route Not Found ${req.originalUrl}`))
}

export default notFound