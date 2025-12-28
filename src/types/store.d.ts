import { Types } from "mongoose";

declare global {
  interface IStore {
    store_name: { en: string; bn?: string };
    store_logo?: string;
    store_cover?: string;
    seller: Types.ObjectId;
    status: "pending" | "approved" | "rejected";
    store_url?: string;
    slug?: string;
  }
}
export {};
