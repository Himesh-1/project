import Doubt from "../models/Doubt.js";

// @desc Post a new doubt
export const createDoubt = async (req, res) => {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({ message: "Only students can post doubts" });
    }

    const { classId, text } = req.body;
    if (!classId || !text) {
      return res.status(400).json({ message: "classId and text are required" });
    }

    const doubt = await Doubt.create({
      classId,
      student: req.user._id,
      text,
    });

    res.status(201).json(doubt);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc List doubts for a class
export const getDoubts = async (req, res) => {
  try {
    const doubts = await Doubt.find({ classId: req.params.classId })
      .populate("student", "name email")
      .populate("replies.user", "name email");
    res.json(doubts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc Reply to a doubt
export const replyDoubt = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Reply text is required" });

    const doubt = await Doubt.findById(req.params.id);
    if (!doubt) return res.status(404).json({ message: "Doubt not found" });

    doubt.replies.push({ user: req.user._id, text });
    await doubt.save();

    res.json(doubt);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
