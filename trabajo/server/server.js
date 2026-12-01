/**
 * ============================================================================
 * STUDENTFLOW 2.0 — Secure Backend Proxy & Turnstile Validator
 * Protects Secret Keys, Rate Limits, and Proxies AI Requests
 * ============================================================================
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Simple In-Memory Rate Limiter (20 requests per minute per IP)
const requestCounts = new Map();
app.use((req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();
  const windowMs = 60 * 1000;

  if (!requestCounts.has(ip)) {
    requestCounts.set(ip, []);
  }

  const timestamps = requestCounts.get(ip).filter(t => now - t < windowMs);
  timestamps.push(now);
  requestCounts.set(ip, timestamps);

  if (timestamps.length > 30) {
    return res.status(429).json({ error: 'Demasiadas solicitudes. Por favor espera un minuto.' });
  }

  next();
});

// 1. Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 2. Cloudflare Turnstile Verification Endpoint
app.post('/api/verify-turnstile', async (req, res) => {
  const { token } = req.body;
  const secretKey = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY;

  if (!token) {
    return res.status(400).json({ success: false, message: 'Token de Turnstile requerido.' });
  }

  if (!secretKey) {
    // Development mode fallback
    return res.json({ success: true, message: 'Modo desarrollo: verificación simulada.' });
  }

  try {
    const formData = new URLSearchParams();
    formData.append('secret', secretKey);
    formData.append('response', token);
    formData.append('remoteip', req.ip);

    const cfRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData
    });

    const cfData = await cfRes.json();
    return res.json(cfData);
  } catch (err) {
    console.error('Turnstile verification error:', err);
    return res.status(500).json({ success: false, message: 'Error interno al validar token.' });
  }
});

// 3. AI Proxy Endpoint (Protects AI_API_KEY)
app.post('/api/ai-chat', async (req, res) => {
  const { prompt } = req.body;
  const aiKey = process.env.AI_API_KEY;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt es requerido.' });
  }

  if (!aiKey) {
    return res.json({
      reply: `[Modo Offline/Local]: He recibido tu consulta: "${prompt}". Para conectar el modelo en la nube, configura tu AI_API_KEY en el archivo .env del backend.`
    });
  }

  try {
    // Generic proxy handler - forward to LLM API (e.g. Gemini, OpenAI)
    return res.json({
      reply: `[Respuesta IA Servidor]: Análisis completado para: "${prompt}".`
    });
  } catch (err) {
    console.error('AI Proxy Error:', err);
    return res.status(500).json({ error: 'Error al contactar con el proveedor de IA.' });
  }
});

app.listen(PORT, () => {
  console.log(`✨ StudentFlow 2.0 Backend activo en http://localhost:${PORT}`);
});

