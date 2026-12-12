import mongoose from "mongoose";
import User from "./User.js";

const sessionSchema = mongoose.Schema({

    user : {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    refreshTokenHash :{
        type: String,
        required:true
    },
    expiresAt : {
        type: Date,
        required:true
    },
    revokedAt : {
        type :Date,
        default: null
    }

},{
    timestamps: true
})

const Session = mongoose.model("session" , sessionSchema)
export default Session