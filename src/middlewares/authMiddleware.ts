import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Seller } from "@/models/seller.model";
// import Buyer from "@/models/buyer.model";
// import Admin from "@/models/admin.model";

interface JwtPayload {
  sub: string; // userId
  jti: string;
  role: "seller" | "staff" | "buyer" | "admin" | "admin-staff";
  iat: number;
  exp: number;
}

const getUserModel = (role: JwtPayload["role"]) => {
  switch (role) {
    case "seller":
    case "staff":
      return Seller;

    // case "buyer":
    //   return Buyer;

    // case "admin":
    // case "admin-staff":
    //   return Admin;

    default:
      throw new Error("Invalid role");
  }
};

export const jwtMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies.accessToken;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

    const Model = getUserModel(decoded.role);
    const user = await Model.findById(decoded.sub);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    req.auth = {
      userId: decoded.sub,
      role: decoded.role,
      jti: decoded.jti,
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
