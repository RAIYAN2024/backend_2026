import { Types } from "mongoose";

declare global {
  interface ISeller {
    name: string;
    email: string;
    phone: string;
    phonePrefix: string;
    password: string;
    shop: Types.ObjectId;
    seller_type: "individual" | "business";
    parent_seller?: Types.ObjectId;
    isActive: boolean;
    status: "pending" | "approved" | "rejected";
    role: "seller" | "staff";
    block: {
      blocked: boolean;
      block_date: Date;
      block_reason: string;
    };
    suspension: {
      suspended: boolean;
      suspension_date: Date;
      suspension_until: Date;
      suspension_reason: string;
    };
    verification: {
      verified: boolean;
      verification_date: Date;
      verification_reason: string;
    };
    comparePassword: (candidatePassword: string) => Promise<boolean>;
  }
}
export {};
