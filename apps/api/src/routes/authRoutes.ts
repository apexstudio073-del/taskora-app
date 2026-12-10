import { Router } from "express";
import { signInSchema, signUpSchema } from "@taskora/shared";
import { login, profile, register } from "../controllers/authController";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";

const router = Router();
router.post("/signup", validateBody(signUpSchema), register);
router.post("/login", validateBody(signInSchema), login);
router.get("/me", requireAuth, profile);
export default router;
