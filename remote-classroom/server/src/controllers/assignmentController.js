import Assignment from "../models/Assignment.js";
import { uploadFile } from "../services/fileService.js";

const BUCKET = "assignments";

// Teacher creates assignment
export const createAssignment = async (req, res) => {
  try {
    if (req.user.role !== "teacher") {
      return res.status(403).json({ message: "Only teachers can create assignments" });
    }

    const { classId, title, description, deadline } = req.body;
    if (!classId || !title || !deadline) {
      return res.status(400).json({ message: "classId, title, and deadline are required" });
    }

    const assignment = await Assignment.create({
      classId,
      teacher: req.user._id,
      title,
      description,
      deadline,
    });

    res.status(201).json(assignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get assignments for a class
export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({ classId: req.params.classId })
      .populate("teacher", "name email")
      .populate("submissions.student", "name email");
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Student submits assignment
export const submitAssignment = async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({ message: "Only students can submit assignments" });
    }

    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    let fileUrl = null;
    if (req.file) {
      const key = `${req.user._id}/${Date.now()}-${req.file.originalname}`;
      fileUrl = await uploadFile(BUCKET, key, req.file.buffer, req.file.mimetype);
    }

    assignment.submissions.push({
      student: req.user._id,
      answerText: req.body.answerText,
      fileUrl,
    });

    await assignment.save();
    res.json(assignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Teacher grades submission
export const gradeSubmission = async (req, res) => {
  try {
    if (req.user.role !== "teacher") {
      return res.status(403).json({ message: "Only teachers can grade submissions" });
    }

    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    const submission = assignment.submissions.id(req.params.subId);
    if (!submission) return res.status(404).json({ message: "Submission not found" });

    submission.grade = req.body.grade;
    await assignment.save();

    res.json(submission);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
