import Class from "../models/Class.js";

// @desc Create a new class
export const createClass = async (req, res) => {
  try {
    if (req.user.role !== "teacher")
      return res.status(403).json({ message: "Only teachers can create classes" });

    const newClass = await Class.create({
      title: req.body.title,
      description: req.body.description,
      teacher: req.user._id,
      schedule: req.body.schedule
    });

    res.status(201).json(newClass);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc Get all classes
export const getClasses = async (req, res) => {
  try {
    const classes = await Class.find().populate("teacher", "name email");
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc Get class by ID
export const getClassById = async (req, res) => {
  try {
    const cls = await Class.findById(req.params.id).populate("teacher", "name email");
    if (!cls) return res.status(404).json({ message: "Class not found" });
    res.json(cls);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc Join a class (student)
export const joinClass = async (req, res) => {
  try {
    if (req.user.role !== "student")
      return res.status(403).json({ message: "Only students can join classes" });

    const cls = await Class.findById(req.params.id);
    if (!cls) return res.status(404).json({ message: "Class not found" });

    if (!cls.students.includes(req.user._id)) {
      cls.students.push(req.user._id);
      await cls.save();
    }

    res.json({ message: "Joined class successfully", cls });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
