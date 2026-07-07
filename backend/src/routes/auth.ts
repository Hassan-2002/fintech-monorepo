import { Router } from "express";
import {
  loginController,
  signupController,
  meController,
  logoutController,
} from "../controllers/authController";

const router = Router();
router.post("/login", loginController);

router.post("/signup", signupController);

router.get("/me", meController);

router.post("/logout", logoutController);

export default router;
