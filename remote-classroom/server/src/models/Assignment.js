import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    answerText: { type: String },
    fileUrl: { type: String },
    grade: { type: String },
  },
  { timestamps: true }
);

const assignmentSchema = new mongoose.Schema(
  {
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String },
    deadline: { type: Date, required: true },
    submissions: [submissionSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Assignment", assignmentSchema);
