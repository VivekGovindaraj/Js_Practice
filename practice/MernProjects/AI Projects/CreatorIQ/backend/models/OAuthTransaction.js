import mongoose, { Mongoose } from "mongoose";

const oAuthTransactionsSchema = new mongoose.Schema({
    user:{
         type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        requried:true,

    },
    stateHash:{
        type:String,
        requried:true
    },
    codeVerifier: {
        type:String,
        requried:true
    },
    expiresAt:{
        type:Date,
        required:true,
        default:null
    }
}, {
    timestamps: true
})

oAuthTransactionsSchema.index(
    {expiresAt:1},
    {expireAfterSeconds: 0}
)
const OAuthTransaction = mongoose.model("OAuthTransactions", oAuthTransactionsSchema)

export default OAuthTransaction;
