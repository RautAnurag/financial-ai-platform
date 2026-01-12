import express from "express";
import authControllers from '../controller/auth.controller.js';
const router = express.Router();



router.post(
    "/register", 
    authControllers.registerUser
);
router.post(
    "/login", 
    authControllers.loginUser
);



export default router;