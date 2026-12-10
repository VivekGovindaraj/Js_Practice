import User from "../models/User.js";
import ErrorHandler from "../utils/errorHandler.js";
import { hashPassword } from "../utils/password.js";


const registerUser = async(user) => {

    const existingUser = User.findOne({email:user.email})

    if(existingUser){
        throw new ErrorHandler("409", "Email ALready registsered!")
    }

    const hashedPassword =await hashPassword(user.password)

    const newUser = User.create({
        name: user.name,
        email:user.email,
        password: hashedPassword
    })

    return newUser
}