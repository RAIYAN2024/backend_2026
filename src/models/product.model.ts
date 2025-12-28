import { Schema, model, Types } from "mongoose";
import slugify from "slugify";

const productVariantSchema = new Schema<IProductVariant>(
  {
    sku: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    options: { type: Map, of: new Schema({ en: String, bn: String }) },
    images: [{ type: String }],
    specialPrice: {
      price: Number,
      startDate: Date,
      endDate: Date,
    },
  },
  { _id: true }
);

const productSpecificationSchema = new Schema<IProductSpecification>(
  {
    key: { en: { type: String, required: true }, bn: String },
    value: { en: { type: String, required: true }, bn: String },
  },
  { _id: false }
);

const specialPriceSchema = new Schema<ISpecialPrice>(
  {
    price: { type: Number, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
  },
  { _id: false }
);

const productSchema = new Schema<IProduct>(
  {
    title: { en: { type: String, required: true }, bn: String },
    category: { type: Types.ObjectId, ref: "Category", required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    images: [{ type: String }],
    seller: { type: Types.ObjectId, ref: "Seller", required: true },
    store: { type: Types.ObjectId, ref: "Shop", required: true },
    seller_sku: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    isActive: { type: Boolean, default: true },
    variants: [productVariantSchema],
    specifications: [productSpecificationSchema],
    specialPrice: specialPriceSchema,
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);
productSchema.pre("save", function () {
  if (this.isNew || this.isModified("title.en")) {
    this.slug = slugify(this.title.en, {
      lower: true,
      strict: true,
      trim: true,
    });
  }
});
export const Product = model<IProduct>("Product", productSchema);
