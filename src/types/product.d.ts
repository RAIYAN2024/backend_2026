declare global {
  interface IProductVariant {
    _id?: Types.ObjectId;
    sku: string;
    price: number;
    stock: number;
    options: { [key: string]: { en: string; bn?: string } };
    images?: string[];
    specialPrice?: {
      price: number;
      startDate: Date;
      endDate: Date;
    };
  }

  interface IProductSpecification {
    key: { en: string; bn?: string };
    value: { en: string; bn?: string };
  }
  interface ISpecialPrice {
    price: number; // discounted price
    startDate: Date; // when the offer starts
    endDate: Date; // when the offer ends
  }

  interface IProduct {
    title: { en: string; bn?: string };
    category: Types.ObjectId;
    price: number;
    stock: number;
    images: string[];
    seller: Types.ObjectId;
    store: Types.ObjectId;
    seller_sku: string;
    slug?: string;
    status: "pending" | "approved" | "rejected";
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    variants?: IProductVariant[];
    specifications?: IProductSpecification[];
    specialPrice?: ISpecialPrice;
    available: boolean;
  }
}
export {};
