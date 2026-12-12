import { Router } from "express";
import { logout, refreshToken } from "../controllers/tokenController.js";

const router = Router();

router
.post('/refresh', refreshToken)
.post('/logout', logout)

export default router

