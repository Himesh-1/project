import mongoose from "mongoose";

const materialSchema = new mongoose.Schema(
  {
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    filename: { type: String, required: true },
    objectName: { type: String, required: true },
    size: { type: Number },
    mimeType: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Material", materialSchema);
