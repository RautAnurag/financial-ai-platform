import express from "express";
import extractControllers from "../controller/extract.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = express.Router();

router.post(
  "/extract-file",
  verifyJWT,
  upload.single("file"),
  extractControllers.extractFile
);


router.post(
  "/extract-url",
  verifyJWT,
  extractControllers.extractUrl
);


router.get(
  "/extract-list",
  verifyJWT,
  extractControllers.extractList
);

export default router;
