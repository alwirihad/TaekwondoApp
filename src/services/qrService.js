// Backend/src/services/qrService.js
import QRCode from "qrcode";
import supabase from "../config/supabaseClient.js"; // pastikan default import

/**
 * Generate QR code, upload to Supabase bucket, return public URL
 * @param {string} text   text to encode (e.g. qr_token)
 * @param {string} filename desired filename (e.g. peserta-uuid.png)
 * @returns {Promise<string>} public URL
 */
export async function generateQRCodeFile(text, filename) {
  try {
    // Generate QR as buffer (PNG)
    const buffer = await QRCode.toBuffer(text, {
      type: "png",
      width: 400,
      margin: 2,
    });

    // Upload ke bucket Supabase
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("uploads") // ⚠️ pastikan ini sama persis dengan nama bucket
      .upload(`qrcodes/${filename}`, buffer, {
        contentType: "image/png",
        upsert: true,
      });

    if (uploadError) {
      console.error("🚨 Supabase Upload Error:", uploadError.message, uploadError);
      throw uploadError;
    }

    console.log("✅ Upload sukses:", uploadData);

    // Ambil public URL
    const { data } = supabase.storage
      .from("uploads")
      .getPublicUrl(`qrcodes/${filename}`);

    return data.publicUrl;
  } catch (err) {
    console.error("🚨 QR Service Error:", err);
    throw err;
  }
}
