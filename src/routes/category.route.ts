import categoryController from "@/controllers/category.controller";
import { Router } from "express";
const router = Router();
router.post("/create", categoryController.Create);
router.get("/", categoryController.GetCategory);
export default router;
