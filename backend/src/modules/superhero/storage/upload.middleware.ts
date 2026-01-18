import multer from "multer";
import path from "path";
import { randomUUID } from "crypto";
import fs from "fs";
import { env } from "../../../core/config/env";
import { ApiError } from "../../../shared/errors/ApiError";

if (!fs.existsSync(env.UPLOAD_DIR)) {
  fs.mkdirSync(env.UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, env.UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    const name = `${randomUUID()}${ext}`;
    cb(null, name);
  }
});

function fileFilter(_req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) {
  // MVP: дозволимо common images
  const ok = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"].includes(file.mimetype);
  if (!ok) return cb(ApiError.badRequest("Only image files are allowed"));
  cb(null, true);
}

export const uploadImages = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024, files: 10 } // 5MB each, up to 10
});

// accept field "images" or "files"
export const uploadImagesFields = uploadImages.fields([
  { name: "images", maxCount: 10 },
  { name: "files", maxCount: 10 }
]);
