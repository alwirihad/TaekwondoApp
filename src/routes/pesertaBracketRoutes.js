// routes/pesertaBracketRoutes.js
import express from "express";
import { getPesertaBracket } from "../controllers/pesertaBracketController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(verifyToken);
// GET /api/peserta/bracket
router.get("/", verifyToken, getPesertaBracket);

export default router;
