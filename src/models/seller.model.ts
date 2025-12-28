import { HydratedDocument, Schema, model } from "mongoose";
import bcrypt from "bcrypt";
const SellerSchema = new Schema<ISeller>(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    phonePrefix: { type: String, required: true, default: "+88" },
    password: { type: String, required: true },
    shop: { type: Schema.Types.ObjectId, ref: "Store" },
    seller_type: {
      type: String,
      enum: ["individual", "business"],
      default: "individual",
    },
    parent_seller: {
      type: Schema.Types.ObjectId,
      ref: "Seller",
      default: null,
    },
    isActive: { type: Boolean, default: true },
    role: { type: String, enum: ["seller", "staff"], default: "seller" },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    block: {
      blocked: { type: Boolean, default: false },
      block_date: { type: Date, default: null },
      block_reason: { type: String, default: "" },
    },
    suspension: {
      suspended: { type: Boolean, default: false },
      suspension_date: { type: Date, default: null },
      suspension_until: { type: Date, default: null },
      suspension_reason: { type: String, default: "" },
    },
    verification: {
      verified: { type: Boolean, default: false },
      verification_date: { type: Date, default: null },
      verification_reason: { type: String, default: "" },
    },
  },
  { versionKey: false, timestamps: true }
);

SellerSchema.pre("save", function (this: HydratedDocument<ISeller>) {
  if (this.isModified("password")) {
    this.password = bcrypt.hashSync(this.password, 10);
  }
});

// COMPARE PASSWORD METHOD
SellerSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

SellerSchema.virtual("parentSeller").get(function () {
  return this.parent_seller;
});

export const Seller = model<ISeller>("Seller", SellerSchema);
