// routes/materialRoutes.js
import express from "express";
import multer from "multer";
import { uploadMaterial, listMaterials, downloadMaterial } from "../controllers/materialController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", protect, upload.single("file"), uploadMaterial);
router.get("/:classId", protect, listMaterials);
router.get("/:id/download", protect, downloadMaterial);

export default router;
