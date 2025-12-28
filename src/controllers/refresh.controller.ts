import { Request, Response } from "express";
import crypto from "crypto";
import { RefreshToken } from "@/models/refreshToken.model";
import { generateAccessToken, generateJTI, hashToken } from "@/utils/auth";

export const refresh = async (req: Request, res: Response) => {
  try {
    const refreshPlain = req.cookies.refreshToken;
    const { deviceId } = req.body;
    if (!refreshPlain || !deviceId)
      return res.status(401).json({ message: "Unauthorized" });

    const tokenHash = hashToken(refreshPlain);

    // Find the old refresh token (must match value + device + not revoked + not expired)
    const old = await RefreshToken.findOne({
      tokenHash,
      deviceId,
      revoked: false,
      expiresAt: { $gt: new Date() },
    });

    // Reuse or invalid token detected
    if (!old) {
      // Revoke all sessions on this device as a security measure
      await RefreshToken.updateMany({ deviceId }, { $set: { revoked: true } });
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    // Revoke the old token (rotation)
    old.revoked = true;
    old.replacedByToken = "rotated";
    await old.save();

    // Generate new tokens
    const newJti = generateJTI();
    const newRefreshPlain = crypto.randomBytes(64).toString("hex");

    await RefreshToken.create({
      userId: old.userId,
      role: old.role,
      jti: newJti,
      tokenHash: hashToken(newRefreshPlain),
      deviceId,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      revoked: false,
    });

    const accessToken = generateAccessToken(
      old.userId.toString(), // sub
      newJti, // jti
      old.role // role
    );

    // Set cookies
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 15 * 60 * 1000, // 15 minutes
    });

    res.cookie("refreshToken", newRefreshPlain, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
export default { refresh };
