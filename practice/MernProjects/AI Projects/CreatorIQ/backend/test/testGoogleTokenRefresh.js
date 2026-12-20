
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

const { refreshGoogleAccessToken } = await import(
  "../services/googleTokenService.js"
);

await mongoose.connect(process.env.MONGODB_URI);

try {
  const accountId = "6b281e6c24d2d89b5d30f8cb";

  const account = await refreshGoogleAccessToken(accountId);

  console.log("Google token refresh successful!");
  console.log("Account:", account.accountName);
  console.log("Status:", account.status);
  console.log("Token expiry:", account.tokenExpiresAt);
} catch (error) {
  console.error("Refresh failed:", error.message);
} finally {
  await mongoose.disconnect();
}
