import { Types } from "mongoose";

declare global {
  interface ICategory {
    name: { en: string; bn?: string };
    parent_category: Types.ObjectId | null;
    commission: string;
    slug: string;
  }
}
export {};
