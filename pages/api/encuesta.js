export default async function handler(req, res) {
  const { id } = req.query
  if (!id) return res.status(400).json({ error: 'missing id' })

  try {
    const url = `${process.env.SUPABASE_URL}/rest/v1/encuestas?select=*&id=eq.${id}`
    const r = await fetch(url, {
      headers: {
        apikey: process.env.SUPABASE_ANON_KEY,
        Authorization: `Bearer ${process.env.SUPABASE_ANON_KEY}`,
        Prefer: 'return=representation'
      }
    })
    const data = await r.json()
    if (!Array.isArray(data) || data.length === 0) {
      return res.status(404).json({ error: 'not found' })
    }
    return res.status(200).json(data[0])
  } catch (e) {
    return res.status(500).json({ error: 'server error' })
  }
}
