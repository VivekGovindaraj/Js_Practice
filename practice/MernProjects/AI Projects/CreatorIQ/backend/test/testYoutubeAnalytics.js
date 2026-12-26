
import dotenv from "dotenv";

const result = dotenv.config({ path: "./.env" });

console.log("ENV loaded:", !result.error);
console.log(
  "Encryption key exists:",
  Boolean(process.env.GOOGLE_TOKEN_ENCRYPTION_KEY)
);

console.log(
  "MongoDB URI exists:",
  Boolean(process.env.MONGODB_URI)
);

const mongoose = (await import("mongoose")).default;
const {
  getYoutubeChannelAnalyticsService,getYoutubeVideoAnalyticsService
} = await import("../services/youtubeAnalyticsService.js");

await mongoose.connect(process.env.MONGODB_URI);

try {
  const accountId = "6b281e6c24d2d89b5d30f8cb";
  const userId = "6b1e9ed47a574c95d3c7c51d";
  const videoId = "sAUsjrAkqOI";

  const analytics = await getYoutubeVideoAnalyticsService(
    accountId,
    userId,
    videoId,
    90
  
  );

  console.log("YouTube Analytics:", analytics);
} catch (error) {
  console.error("Analytics test failed:", error.message);
} finally {
  await mongoose.disconnect();
}

app.get("/test-google-error", (req, res, next) => {
    const error = new Error("Google API test error");

    error.code = 403;
    error.response = {
        status: 403,
        data: {
            error: {
                message: "Forbidden"
            }
        }
    };

    next(error);
});