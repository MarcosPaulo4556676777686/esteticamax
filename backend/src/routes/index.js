import { Router } from "express";
import { getHealth } from "../controllers/healthController.js";
import { createLead } from "../controllers/leadController.js";
import { validateLead } from "../middleware/validateLead.js";

const router = Router();

router.get("/health", getHealth);
router.post("/lead", validateLead, createLead);

export default router;
