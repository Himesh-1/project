import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    schedule: {
      start: { type: Date },
      durationMin: { type: Number }
    },
    slides: [{ type: String }], // file URLs from MinIO later
  },
  { timestamps: true }
);

export default mongoose.model("Class", classSchema);
