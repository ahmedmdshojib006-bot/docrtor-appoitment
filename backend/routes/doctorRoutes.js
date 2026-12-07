import { Router } from "express";
import { createDoctor, listDoctors } from "../controllers/doctorController.js";
import { protect, allowRoles, requirePasswordUpdated } from "../middleware/auth.js";

const router = Router();
router.use(protect, requirePasswordUpdated);
router.post("/", allowRoles("admin"), createDoctor);
router.get("/", allowRoles("admin", "doctor"), listDoctors);
export default router;
