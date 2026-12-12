import jwt from 'jsonwebtoken'
import crypto from 'crypto'

export const generateAccessToken = (user) => {
    return jwt.sign({
        id:user._id,
        email:user.email
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn:process.env.ACCESS_TOKEN_EXPIRY
    }
)
}

export const generateRefreshToken = (user) => {
    return jwt.sign({
        id:user._id
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY
    }
)
}

export const hashRefreshToken = (token) => {
    return crypto.createHash('sha256').update(token).digest('hex')
}


export const verifyRefreshToken = (token) => {
    return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET)
}

export const verfiyAccessToken = (token) => {
    return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
}