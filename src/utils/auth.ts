import jwt from "jsonwebtoken";
import crypto from "crypto";

export const generateJTI = () => crypto.randomUUID();
export const generateAccessToken = (
  userId: string,
  jti: string,
  role: string
) => {
  return jwt.sign(
    {
      sub: userId, // ✅ user identity
      jti, // ✅ session id
      role, // ✅ role
    },
    process.env.JWT_SECRET!,
    { expiresIn: "15m" }
  );
};

export const hashToken = (token: string) =>
  crypto.createHash("sha256").update(token).digest("hex");
