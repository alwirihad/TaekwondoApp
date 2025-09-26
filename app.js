import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import pesertaRoutes from './src/routes/pesertaRoutes.js';
import authRoutes from './src/routes/authRoutes.js';
import pesertaBracketRoutes from './src/routes/pesertaBracketRoutes.js'; // ⬅️ ini router

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Routes
app.use('/api/auth', authRoutes);
//app.use('/uploads', express.static("uploads"));
app.use('/api/peserta/bracket', pesertaBracketRoutes);
app.use('/api/peserta', pesertaRoutes);


app.get('/', (req, res) => res.send('Taekwondo API is up'));

export default app;
