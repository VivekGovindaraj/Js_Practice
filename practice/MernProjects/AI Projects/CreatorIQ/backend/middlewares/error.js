import ErrorHandler from "../utils/errorHandler.js";

const errorMiddleware = (err, req, res, next) => {

    let error = err;

    if(err.name === "CastError"){

        error = new ErrorHandler(400,`Invalid ID format for ${err.path}`);
    }

    if(err.name === "ValidationError"){

        const errors = Object.values( err.errors ).map(
            items => items.message
        )

        error = new ErrorHandler(422, "Validation failed", errors)
    }

    if(err.code === 11000){
        const field = Object.keys(err.keyValue || {})[0]

        error = new ErrorHandler(409, `${field || "field"} already exists`)
    }


    if (err.response?.data?.error) {
    const statusCode = Number(err.code);

    error = new ErrorHandler(
        statusCode >= 400 && statusCode <= 599 ? statusCode : 502,
        "Google API request failed"
    );
}

    const statusCode = error.statusCode || 500;


    res.status(statusCode).json({
        success: false,
        message: error.message || "Internal server error",
        errors: error.errors || [],
        ... (process.env.NODE_ENV === "development" && {
            stack : error.stack
        })
    })

}

export default errorMiddleware