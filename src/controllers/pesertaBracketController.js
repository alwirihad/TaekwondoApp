// controllers/pesertaBracketController.js
import supabase from "../config/supabaseClient.js";

export const getPesertaBracket = async (req, res) => {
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
        created_at,
        updated_at,
        kelas_id,
        kategori_id,
        kelas:kelas_id (id, nama),
        kategori:kategori_id (id, nama)
      `);

    if (kelas_id !== undefined) {
      if (kelas_id === "null") query = query.is("kelas_id", null);
      else query = query.eq("kelas_id", kelas_id);
    }
    if (kategori_id) query = query.eq("kategori_id", kategori_id);

    query = query
    .order("no_partai", { ascending: true })
    .order("kategori_id", { ascending: true })
      .order("kelas_id", { ascending: true })
      .order("jenis_kelamin", { ascending: true })


    const { data, error } = await query;
    if (error) throw error;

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
