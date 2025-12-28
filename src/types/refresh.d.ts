import { Types } from "mongoose";

declare global {
  interface IRefreshToken {
    _id?: Types.ObjectId;
    jti: string;
    deviceId: string;
    userId: Types.ObjectId;
    role: string;
    expiresAt: Date;
    revoked?: boolean;
    replacedByToken?: string;
    ip?: string;
    userAgent?: string;
    createdAt?: Date;
    updatedAt?: Date;
  }
}
