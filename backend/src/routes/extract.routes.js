import express from "express";
import extractControllers from "../controller/extract.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = express.Router();

/**
 * Add FILE source to a research session
 * POST /api/v1/sessions/:sessionId/sources/file
 */
router.post(
  "/:sessionId/sources/file",
  verifyJWT,
  upload.single("file"),
  extractControllers.extractFile
);

/**
 * Add URL source to a research session
 * POST /api/v1/sessions/:sessionId/sources/url
 */
router.post(
  "/:sessionId/sources/url",
  verifyJWT,
  extractControllers.extractUrl
);

/**
 * List all sources of a session
 * GET /api/v1/sessions/:sessionId/sources
 */
router.get(
  "/:sessionId/sources",
  verifyJWT,
  extractControllers.extractList
);

export default router;
