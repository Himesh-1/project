import express from "express";
import { createClass, getClasses, getClassById, joinClass } from "../controllers/classController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(protect, createClass)
  .get(protect, getClasses);

router.route("/:id")
  .get(protect, getClassById);

router.route("/:id/join")
  .post(protect, joinClass);

export default router;
