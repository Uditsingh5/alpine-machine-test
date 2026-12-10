import { Router } from "express";
import {
    getAll,
    getById,
    addProduct,
    update,
    remove,
} from "../controllers/product.controller.js";

export const productRouter = Router();

productRouter.use("/getAll", getAll);
productRouter.use("/get/:id", getById);
productRouter.use("/add", addProduct);
productRouter.use("/update", update);
productRouter.use("/remove", remove);

export default productRouter;
