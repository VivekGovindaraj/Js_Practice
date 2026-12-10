import bcrypt from 'bcryptjs'


let saltRounds = 12;

export const hashPassword = async (pasword) => {

    return await bcrypt.hash(pasword, saltRounds)
}

export const comparePassword = async(password,hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword)
}