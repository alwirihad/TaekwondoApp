// Backend/src/services/qrService.js
import QRCode from "qrcode";
import fs from "fs";
import path from "path";

/**
 * Generate QR code PNG file in ./uploads and return the filename.
 * @param {string} text  text to encode (we'll use qr token)
 * @param {string} filename desired filename (e.g. peserta-nama-uuid.png)
 * @returns {Promise<string>} filename (not full URL)
 */
export async function generateQRCodeFile(text, filename) {
  const uploadsDir = path.resolve("uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const filePath = path.join(uploadsDir, filename);

  // toFile returns a Promise
  await QRCode.toFile(filePath, text, {
    type: "png",
    width: 400,
    margin: 2,
  });

  return filename;
}
