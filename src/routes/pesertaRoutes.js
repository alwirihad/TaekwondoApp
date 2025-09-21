import express from "express";
import {
  createPeserta,
  getPeserta,
  getPesertaByUuid,
  updatePeserta,
  deletePeserta,
  scanPeserta,
} from "../controllers/pesertaController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyToken)

router.post("/scan", verifyToken, scanPeserta);

router.post("/", verifyToken, createPeserta);
router.get("/", verifyToken, getPeserta);
router.get("/:uuid", verifyToken, getPesertaByUuid);
router.put("/:uuid", verifyToken, updatePeserta);
router.delete("/:uuid", verifyToken, deletePeserta);

export default router;
