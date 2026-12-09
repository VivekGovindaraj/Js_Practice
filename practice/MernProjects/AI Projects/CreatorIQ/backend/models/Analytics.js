import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    socialAccountId :{
        type: mongoose.Schema.Types.ObjectId,
        ref:"SocialAccount",
        required:true
    },
    contentId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Content",
        required:true
    },
    views:{
        type:Number,
        default: null,
        min:0
    },
    likes:{
        type:Number,
        default:null,
        min:0
    },
    comments:{
        type:Number,
        default:null,
        min:0
    },
    shares:{
        type:Number,
        default:null,
        min:0
    },
    saves:{
        type:Number,
        default:null,
        min:0
    },

    reposts:{
        type:Number,
        default :null,
        min:0
    },
    reach: {
      type: Number,
      default: null,
      min: 0,
    },
     impressions: {
      type: Number,
      default: null,
      min: 0,
    },
    engagementRate: {
      type: Number,
      default: null,
      min: 0,
    },
     recordedAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  
})

analyticsSchema.index(
  { contentId: 1, recordedAt: 1 },
  { unique: true }
);
const Analytics = mongoose.model("Analytics", analyticsSchema);
export default Analytics;