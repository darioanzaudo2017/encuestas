export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method not allowed' })
  const body = req.body || {}
  try {
    const r = await fetch(process.env.N8N_RESPUESTAS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    if (!r.ok) {
      const txt = await r.text()
      return res.status(500).json({ error: 'n8n failed', details: txt })
    }
    return res.status(200).json({ ok: true })
  } catch (e) {
    return res.status(500).json({ error: 'server error' })
  }
}
