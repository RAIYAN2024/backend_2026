import { HydratedDocument, Schema, model } from "mongoose";
import slugify from "slugify";
const CategorySchema = new Schema<ICategory>(
  {
    name: { en: { type: String, require: true }, bn: { type: String } },
    parent_category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    commission: String,
    slug: { type: String, unique: true },
  },
  { versionKey: false, timestamps: true }
);

CategorySchema.pre("save", function (this: HydratedDocument<ICategory>) {
  if (this.isNew || this.isModified("name.en")) {
    this.slug = slugify(this.name.en, {
      lower: true,
      strict: true,
      trim: true,
    });
  }
});
export const Category = model<ICategory>("Category", CategorySchema);
