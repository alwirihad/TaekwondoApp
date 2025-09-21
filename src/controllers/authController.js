import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import supabase from "../config/supabaseClient.js";

const JWT_SECRET = process.env.JWT_SECRET; // ganti dengan env

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const { data: user, error } = await supabase.from("users").select("*").eq("username", username).single();
    if (error || !user) return res.status(401).json({ error: "User tidak ditemukan" });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ error: "Password salah" });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });

    res.json({ message: "Login sukses", token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
