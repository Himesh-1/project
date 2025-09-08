import dotenv from "dotenv";
dotenv.config();

export const PORT = process.env.PORT || 5000;
export const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/remote_classroom";
export const JWT_SECRET = process.env.JWT_SECRET || "changeme";

export const MINIO_ENDPOINT = process.env.MINIO_ENDPOINT || 'minio';
export const MINIO_ACCESS_KEY = process.env.MINIO_ACCESS_KEY || 'minioadmin';
export const MINIO_SECRET_KEY = process.env.MINIO_SECRET_KEY || 'minioadmin';