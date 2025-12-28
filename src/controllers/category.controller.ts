import { Category } from "@/models/category.model";
import { Request, Response } from "express";
import { Types } from "mongoose";

async function Create(req: Request, res: Response) {
  try {
    const { name, commission, parent_category } = req.body;
    let parentId: Types.ObjectId | null = null;
    if (parent_category) {
      if (!Types.ObjectId.isValid(parent_category)) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid parent_category ID" });
      }
      parentId = new Types.ObjectId(parent_category);
    }
    await Category.create({
      name: { en: name.en, bn: name.bn || name.en },
      commission,
      parent_category: parentId,
    });
    res.status(201).json({ success: true, message: "Category create success" });
  } catch (error: any) {
    console.log(error.message);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
        code: "category_exist",
      });
    }
  }
}

async function GetCategory(req: Request, res: Response) {
  try {
    const result = await Category.find();
    res
      .status(200)
      .json({ success: true, message: "Fetch Category", data: result });
  } catch (error: unknown) {}
}

export default { Create, GetCategory };
