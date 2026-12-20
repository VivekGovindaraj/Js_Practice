import mongoose from 'mongoose';

const socialAccountSchema  = new mongoose.Schema({
   userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
   },
   platform:{
    type:String,
    enum:["youtube","instagram"],
    required:true
   },
   platformAccountId:{
    type:String,
    required:true,
    trim:true
   },
   accountName :{
    type:String,
    required:true,
    trim:true
   },
   userName:{
    type:String,
    required:true,
    trim:true,
    maxlength:100
   },
   scopes:{
    type:[String],      
    default:[],
   },
    status: {
      type: String,
      enum: ["connected", "disconnected", "reconnect_required"],
      default: "connected",
    },
    connectedAt: {
      type: Date,
      default: Date.now,
    },
    lastSyncedAt: {
      type: Date,
      default: null,
    },
    accessToken: {
    type: String,
    select: false,
    default: null,
  },
  refreshToken: {
    type: String,
    select: false,
    default: null,
  },
  tokenExpiresAt: {
    type: Date,
    default: null,
  }
},
{
    timestamps: true
}


);

socialAccountSchema.index(
  {
    userId: 1,
    platform: 1,
    platformAccountId: 1,
  },
  {
    unique: true,
  }
)

const SocialAccount = mongoose.model("SocialAccount", socialAccountSchema);

export default SocialAccount;