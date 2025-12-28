import { Types } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      user?: any;
      auth?: {
        userId: string;
        role: string;
        jti: string;
      };
    }
  }
}

export {};
