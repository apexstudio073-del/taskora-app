import { Router } from "express";
import { taskInputSchema, taskUpdateSchema } from "@taskora/shared";
import * as taskController from "../controllers/taskController";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";

const router = Router();
router.use(requireAuth);
router.get("/", taskController.list);
router.post("/", validateBody(taskInputSchema), taskController.create);
router.patch("/:id", validateBody(taskUpdateSchema), taskController.update);
router.delete("/:id", taskController.remove);
export default router;
