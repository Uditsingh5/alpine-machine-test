import { Router } from "express";
import {
    getAll,
    getById,
    addProduct,
    update,
    remove,
} from "../controllers/product.controller.js";

export const productRouter = Router();

productRouter.post("/add", addProduct);

productRouter.get("/getAll", getAll);
productRouter.get("/get/:id", getById);

productRouter.patch("/update", update);
productRouter.delete("/remove", remove);

export default productRouter;
