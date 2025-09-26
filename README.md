# Encuesta Dinámica (Next.js + Vercel)

Frontend simple que renderiza encuestas dinámicas desde Supabase y envía respuestas a n8n.

## Variables de entorno
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `N8N_RESPUESTAS_WEBHOOK_URL`

## Desarrollo local
```bash
npm install
npm run dev
```
Abrí `http://localhost:3000` y navegá a `/encuesta/<id>`.
