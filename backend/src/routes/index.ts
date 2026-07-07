import { Router } from "express";
import authRoutes from "./auth";
import transactionRoutes from "./transactionRoutes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/transactions", transactionRoutes);
export default router;
