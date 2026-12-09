import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    socialAccountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SocialAccount",
      required: true,
    },
    platform: {
      type: String,
      enum: ["youtube", "instagram"],
      required: true,
    },
    platformContentId: {
      type: String,
      required: true,
      trim: true,
    },
    contentType: {
        type: String,
        enum: ["short", "reel", "video", "post", "carousel", "live"],
        required: true,

        validate: {
            validator: function (value) {
            const allowedTypes = {
                youtube: ["short", "video", "live"],
                instagram: ["reel", "video", "post", "carousel"],
            };

            return allowedTypes[this.platform]?.includes(value);
            },
            message: "Invalid content type for the selected platform",
        },
    },
    title: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
    },
    caption: {
      type: String,
      trim: true,
      default: "",
    },
        description: {
      type: String,
      trim: true,
      default: "",
    },thumbnailUrl: {
      type: String,
      default: null,
    },

    contentUrl: {
      type: String,
      default: null,
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["published", "deleted", "unavailable"],
      default: "published",
    },

    lastSyncedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate content within the same social account.
contentSchema.index(
  { socialAccountId: 1, platformContentId: 1 },
  { unique: true }
);

// Useful for retrieving a user's content by publishing date.
contentSchema.index({ userId: 1, publishedAt: -1 });

const Content = mongoose.model("Content", contentSchema);

export default Content;