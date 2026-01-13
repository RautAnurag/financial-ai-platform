import express from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import researchSessionController from "../controller/researchSession.controller.js";

const router = express.Router();


/**
 * Create new research session
 * POST /api/v1/sessions
 */

router.post("/", verifyJWT, researchSessionController.createSession);



/**
 * List sessions (optional but recommended)
 * GET /api/v1/sessions
 */
// router.get("/", verifyJWT, researchSessionController.listSessions);

export default router;
