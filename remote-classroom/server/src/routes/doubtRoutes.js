import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createDoubt, getDoubts, replyDoubt } from "../controllers/doubtController.js";

const router = express.Router();

// Student posts a doubt
router.post("/", protect, createDoubt);

// Get all doubts for a class
router.get("/:classId", protect, getDoubts);

// Reply to a doubt
router.post("/:id/reply", protect, replyDoubt);

export default router;
