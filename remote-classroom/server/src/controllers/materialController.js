// controllers/materialController.js
import { minioClient, BUCKET } from "../config/minio.js";
import Material from "../models/Material.js";
import { v4 as uuidv4 } from "uuid";

export const uploadMaterial = async (req, res) => {
  try {
    if (req.user.role !== 'teacher') {
      return res.status(403).json({ message: 'Only teachers can upload materials' });
    }
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const objectName = `${req.body.classId}/${Date.now()}-${uuidv4()}-${req.file.originalname}`;

    await minioClient.putObject(
      BUCKET,
      objectName,
      req.file.buffer,
      req.file.size,
      { "Content-Type": req.file.mimetype }
    );

    const material = await Material.create({
      classId: req.body.classId,
      teacher: req.user._id,
      filename: req.file.originalname,
      objectName: objectName, // Store objectName instead of full URL
      size: req.file.size,
      mimeType: req.file.mimetype,
    });

    res.status(201).json(material);
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Upload failed" });
  }
};

export const listMaterials = async (req, res) => {
  try {
    const materials = await Material.find({ classId: req.params.classId });
    res.json(materials);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch materials" });
  }
};

export const downloadMaterial = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    const objectStream = await minioClient.getObject(BUCKET, material.objectName);

    res.setHeader('Content-Disposition', `attachment; filename="${material.filename}"`);
    res.setHeader('Content-Type', material.mimeType);

    objectStream.pipe(res);
  } catch (err) {
    console.error("Download error:", err);
    res.status(500).json({ message: "Download failed" });
  }
};
