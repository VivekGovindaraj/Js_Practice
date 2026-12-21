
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
  getValidGoogleAccessTokenService
} = await import("../services/googleTokenService.js");

await mongoose.connect(process.env.MONGODB_URI);

try {
  const accountId = "6b281e6c24d2d89b5d30f8cb";
  const userId = "6b1e86c637b47f3fd7d4b343"

  const accessToken = await getValidGoogleAccessTokenService(accountId,userId);

  console.log("Valid Google access token retrieved:", Boolean(accessToken));

} catch (error) {
  console.error("Test failed:", error.message);
} finally {
  await mongoose.disconnect();
}
