import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";
import {
  getFeaturedProducts,
  getProductById,
  getProducts,
  getProductsByCategory,
  getProductsGroupedByCategory,
  getProductsSearch,
  uploadProduct,
} from "../controllers/product.controllers.js";

const router = Router();

router
  .route("/product-upload")
  .post(authMiddleware, upload.array("images", 5), uploadProduct);
router.route("/").get(getProducts);
router.route("/:id").get(getProductById);
router.route("/featured").get(getFeaturedProducts);
router.route("/category/:category").get(getProductsByCategory);
router.route("/grouped-by-category").get(getProductsGroupedByCategory);
router.route("/search").get(getProductsSearch);

export default router;
