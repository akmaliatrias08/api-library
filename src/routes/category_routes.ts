import { Request, Response, Router } from "express";
import { CategoryController } from "../controllers/category_controller";

const CategoryRoutes = Router()

CategoryRoutes.post("/create", CategoryController.create)
CategoryRoutes.get("/get-all", CategoryController.getAll)
CategoryRoutes.get("/get-one/:id", CategoryController.getById)
CategoryRoutes.patch("/update/:id", CategoryController.updateById)

export default CategoryRoutes