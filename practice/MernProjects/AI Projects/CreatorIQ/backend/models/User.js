import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type:String,
        required:[true,'Name is required'],
        trim:true,
        minlength:2,
        maxlength:50
    },
    email:{
        type:String,
        required: [true,"Email is required"],
        trim:true,
        unique:true,
        lowercase:true,
        maxlength:254   ,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],

    },
    password:{
        type:String,
        required:[true, "Password is required"],
        select:false
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"

    },
    isEmailVerified: {
    type: Boolean,
    default: false
    },
    isActive:{
        type:Boolean,
        default:true
    },
    deletedAt: {
        type: Date,
        default: null
    }

},{
    
    timestamps:true
})

const User = mongoose.model("User", userSchema);

export default User;