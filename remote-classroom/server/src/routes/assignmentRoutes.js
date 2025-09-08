import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import {
  createAssignment,
  getAssignments,
  submitAssignment,
  gradeSubmission,
} from "../controllers/assignmentController.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Teacher creates assignment
router.post("/", protect, createAssignment);

// Get all assignments for a class
router.get("/:classId", protect, getAssignments);

// Student submits assignment
router.post("/:id/submit", protect, upload.single("file"), submitAssignment);

// Teacher grades submission
router.post("/:id/grade/:subId", protect, gradeSubmission);

export default router;
