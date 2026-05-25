import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createOrder, getOrderById, getOrders, updateOrderStatus } from "../controllers/order.controllers.js";



const router = Router();


router.route("/").get(authMiddleware, getOrders);
router.route("/:id").get(authMiddleware, getOrderById);
router.route("/:id/status").put(authMiddleware, updateOrderStatus);
router.route("/create").post(authMiddleware, createOrder);

export default router;