import { Env } from "@/config/env";
import { HydratedDocument, Schema, model } from "mongoose";
import slugify from "slugify";
const StoreSchema = new Schema<IStore>(
  {
    store_name: {
      en: { type: String, required: true },
      bn: { type: String },
    },
    store_logo: { type: String },
    store_cover: { type: String },
    seller: { type: Schema.Types.ObjectId, ref: "Seller", required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    store_url: { type: String, unique: true },
    slug: { type: String, unique: true },
  },
  { versionKey: false, timestamps: true }
);

StoreSchema.pre("save", function (this: HydratedDocument<IStore>) {
  if (this.isNew || this.isModified("store_name.en")) {
    this.slug = slugify(this.store_name.en, {
      lower: true,
      strict: true,
      trim: true,
    });
    this.store_url = `${Env.CLIENT_URL}/shop/${this.slug}`;
  }
});
export const Store = model<IStore>("Store", StoreSchema);
