import multer from "multer"
import os from "os"
import path from "path"
import fs from "fs"

// Vercel's filesystem is read-only except /tmp
const tempDir = process.env.VERCEL ? path.join(os.tmpdir(), "uploads") : "./public/temp";
fs.mkdirSync(tempDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, tempDir)
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname)
  }
})

export const upload = multer({ storage: storage })
