import supabase from "./src/config/supabaseClient.js";
import { v4 as uuidv4 } from "uuid";
import { generateQRCodeFile } from "./src/services/qrService.js";

(async () => {
  const { data: pesertaList, error } = await supabase
    .from("peserta")
    .select("*")
    .is("qr_image", null);

  if (error) throw error;

  for (const p of pesertaList) {
    const token = uuidv4();
    const safeName = p.nama.toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_-]/g, "");
    const fileName = `peserta_${safeName}_${token}.png`;
    const path = await generateQRCodeFile(token, fileName);

    await supabase
      .from("peserta")
      .update({ qr_token: token, qr_image: path })
      .eq("id", p.id);
  }

  console.log("QR code berhasil dibuat untuk peserta yang belum punya.");
})();
