// controllers/pesertaController.js
import supabase from "../config/supabaseClient.js";
import { v4 as uuidv4 } from "uuid";
import { generateQRCodeFile } from "../services/qrService.js";

/* ============================================================
   CREATE Peserta
   ============================================================ */
export const createPeserta = async (req, res) => {
  try {
    const body = req.body;
    const arr = Array.isArray(body) ? body : [body];

    const insertData = await Promise.all(
      arr.map(async (item) => {
        const qrToken = uuidv4();
        const safeName = item.nama
          .toLowerCase()
          .replace(/\s+/g, "_")
          .replace(/[^a-z0-9_-]/g, "");
        const fileName = `peserta_${safeName}_${qrToken}.png`;
        const qrPath = await generateQRCodeFile(qrToken, fileName);

        return {
          nama: item.nama,
          klub: item.klub,
          jenis_kelamin: item.jenis_kelamin,
          kategori_id: item.kategori_id,
          kelas_id: item.kelas_id,
          berat_badan: item.berat_badan,
          tinggi_badan: item.tinggi_badan,
          umur: item.umur,
          qr_token: qrToken,
          qr_image: qrPath,
          status: "belum tanding",
          no_partai: item.no_partai ?? null,
        };
      })
    );

    const { data, error } = await supabase
      .from("peserta")
      .insert(insertData)
      .select();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ============================================================
   GET semua peserta (JOIN kelas & kategori)
   ============================================================ */
/* ============================================================
   GET semua peserta (JOIN kelas & kategori) — Sudah terurut
   ============================================================ */
export const getPeserta = async (req, res) => {
  try {
    const { kelas_id, kategori_id } = req.query;

    let query = supabase
      .from("peserta")
      .select(`
        uuid,
        nama,
        klub,
        jenis_kelamin,
        berat_badan,
        tinggi_badan,
        umur,
        no_partai,
        status,
        qr_token,
        qr_image,
        created_at,
        updated_at,
        kelas_id,
        kategori_id,
        kelas:kelas_id (id, nama),
        kategori:kategori_id (id, nama)
      `);

    // filter kalau ada query kelas_id
    if (kelas_id !== undefined) {
      if (kelas_id === 'null') {
        query = query.is('kelas_id', null);
      } else {
        query = query.eq('kelas_id', kelas_id);
      }
    }

    // filter kalau ada query kategori_id
    if (kategori_id) query = query.eq("kategori_id", kategori_id);

    // urutkan duluan berdasarkan kategori_id, lalu kelas_id, lalu jenis_kelamin, lalu no_partai ASC
    query = query
      .order("kategori_id", { ascending: true })
      .order("kelas_id", { ascending: true })
      .order("jenis_kelamin", { ascending: true })
      .order("no_partai", { ascending: true });

    const { data, error } = await query;
    if (error) throw error;

    // Flatten nama kelas & kategori supaya gampang di frontend
    const peserta = data.map((p) => ({
      ...p,
      kelas_nama: p.kelas?.nama ?? null,
      kategori_nama: p.kategori?.nama ?? null,
    }));

    res.json(peserta);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ============================================================
   GET peserta by UUID (JOIN kelas & kategori)
   ============================================================ */
export const getPesertaByUuid = async (req, res) => {
  try {
    const { uuid } = req.params;
    const { data, error } = await supabase
      .from("peserta")
      .select(`
        uuid,
        nama,
        klub,
        jenis_kelamin,
        berat_badan,
        tinggi_badan,
        umur,
        no_partai,
        status,
        qr_token,
        qr_image,
        created_at,
        updated_at,
        kelas_id,
        kategori_id,
        kelas:kelas_id (id, nama),
        kategori:kategori_id (id, nama)
      `)
      .eq("uuid", uuid)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Peserta tidak ditemukan" });

    res.json({
      ...data,
      kelas_nama: data.kelas?.nama ?? null,
      kategori_nama: data.kategori?.nama ?? null,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ============================================================
   UPDATE peserta
   ============================================================ */
export const updatePeserta = async (req, res) => {
  try {
    const { uuid } = req.params;
    const updates = req.body;

    const { data, error } = await supabase
      .from("peserta")
      .update(updates)
      .eq("uuid", uuid)
      .select()
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Peserta tidak ditemukan" });

    res.json({ message: "Peserta berhasil diupdate", peserta: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ============================================================
   DELETE peserta
   ============================================================ */
export const deletePeserta = async (req, res) => {
  try {
    const { uuid } = req.params;
    const { data, error } = await supabase
      .from("peserta")
      .delete()
      .eq("uuid", uuid)
      .select()
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Peserta tidak ditemukan" });

    res.json({ message: "Peserta berhasil dihapus", peserta: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ============================================================
   SCAN peserta (ubah status)
   ============================================================ */
export const scanPeserta = async (req, res) => {
  try {
    const { qrToken } = req.body;
    if (!qrToken) return res.status(400).json({ error: "qrToken dibutuhkan" });

    const { data: peserta, error: findErr } = await supabase
      .from("peserta")
      .select("*")
      .eq("qr_token", qrToken)
      .single();

    if (findErr || !peserta) {
      return res.status(404).json({ error: "Peserta tidak ditemukan" });
    }

    let nextStatus = peserta.status;
      if (peserta.status === "belum tanding") nextStatus = "sudah ada";
      else if (peserta.status === "sudah ada") nextStatus = "sudah tanding";


    const { data, error } = await supabase
      .from("peserta")
      .update({ status: nextStatus })
      .eq("qr_token", qrToken)
      .select()
      .single();

    if (error) throw error;
    res.json({ message: "Status berhasil diperbarui", peserta: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
