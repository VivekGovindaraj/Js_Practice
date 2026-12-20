
import dotenv from "dotenv";

dotenv.config({ path: "../.env" });

const {
  encryptToken,
  decryptToken,
} = await import("../utils/tokenEncryption.js");

console.log(
  "Encryption key loaded:",
  Boolean(process.env.GOOGLE_TOKEN_ENCRYPTION_KEY)
);

const originalToken = "my-google-access-token-123";

const encryptedToken = encryptToken(originalToken);
const decryptedToken = decryptToken(encryptedToken);

console.log("Original:", originalToken);
console.log("Encrypted:", encryptedToken);
console.log("Decrypted:", decryptedToken);

console.log(
  "Encryption test:",
  originalToken === decryptedToken ? "PASSED" : "FAILED"
);
