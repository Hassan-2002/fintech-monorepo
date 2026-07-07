import { Router } from "express";
import {
  getAllTransactions,
  topTransactions,
} from "../controllers/transactionsController";
import { isAuth } from "../middleware/authMiddleware";

const router = Router();

router.get("/", isAuth, getAllTransactions);
router.get("/top-transactions", isAuth, topTransactions);

export default router;
