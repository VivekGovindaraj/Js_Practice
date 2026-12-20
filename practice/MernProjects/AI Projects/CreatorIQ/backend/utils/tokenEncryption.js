
import crypto, { Cipheriv } from 'crypto';

const ENCRYPTION_KEY = Buffer.from(
   process.env.GOOGLE_TOKEN_ENCRYPTION_KEY,
   "base64"
)

if(ENCRYPTION_KEY.length !== 32){
    throw new Error("Google token encryption key must be 32 bytes.");
}

export const  encryptToken = (token) => {
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv(
        "aes-256-gcm",
        ENCRYPTION_KEY,
        iv
    )

    let encrypted = cipher.update(token, "utf8", "base64");

    encrypted += cipher.final("base64");
    const authTag = cipher.getAuthTag();
    return `${iv.toString("base64")}:${authTag.toString("base64")}:${encrypted}`
}

export const decryptToken = (encryptedData) => {
    const [iv, authTag, encrypted] = encryptedData.split(":");

    const decipher= crypto.createDecipheriv(
        "aes-256-gcm",
        ENCRYPTION_KEY,
        Buffer.from(iv, "base64")
    )

    decipher.setAuthTag(Buffer.from(authTag, "base64"));
    let decrypted = decipher.update(encrypted, "base64", 'utf8')
    decrypted += decipher.final("utf8");

    return decrypted;

}