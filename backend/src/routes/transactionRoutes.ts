import { Router } from "express";
import {
  getAllTransactions,
  topTransactions,
  getPaginatedTransactions,
} from "../controllers/transactionsController";
import { isAuth } from "../middleware/authMiddleware";

const router = Router();

router.get("/", isAuth, getAllTransactions);
router.get("/top-transactions", isAuth, topTransactions);
router.get("/transaction/:page/:pageSize", isAuth, getPaginatedTransactions);
export default router;
