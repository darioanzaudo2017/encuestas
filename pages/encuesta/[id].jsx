import { useState, useEffect } from 'react'

export default function Encuesta({ id }) {
  const [encuesta, setEncuesta] = useState(null)
  const [respuestas, setRespuestas] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [ok, setOk] = useState(false)

  useEffect(() => {
    fetch(`/api/encuesta?id=${id}`)
      .then(res => res.json())
      .then(data => setEncuesta(data))
      .catch(() => setEncuesta(null))
  }, [id])

  const handleChange = (qid, value) => {
    setRespuestas(prev => ({ ...prev, [qid]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setEnviando(true)
    try {
      const r = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ encuesta_id: id, respuestas })
      })
      if (r.ok) setOk(true)
    } finally {
      setEnviando(false)
    }
  }

  if (!encuesta) return <p className="p-6">Cargando encuesta...</p>
  if (ok) return <div className="p-6 max-w-xl mx-auto">
    <h1 className="text-2xl font-bold mb-2">¡Gracias por participar!</h1>
    <p>Tu respuesta fue registrada.</p>
  </div>

  const preguntas = encuesta?.definicion?.preguntas || []

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-1">{encuesta.titulo}</h1>
      <p className="text-gray-600 mb-4">{encuesta.descripcion || ''}</p>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-xl shadow p-4">
        {preguntas.map(p => (
          <div key={p.id}>
            <label className="block font-semibold mb-1">{p.texto}</label>

            {p.tipo === 'texto' && (
              <input
                type="text"
                className="w-full border rounded p-2"
                onChange={(e) => handleChange(p.id, e.target.value)}
                required={p.requerido}
              />
            )}

            {p.tipo === 'textarea' && (
              <textarea
                className="w-full border rounded p-2"
                rows={p.filas || 3}
                onChange={(e) => handleChange(p.id, e.target.value)}
                required={p.requerido}
              />
            )}

            {p.tipo === 'escala' && (
              <select
                className="w-full border rounded p-2"
                onChange={(e) => handleChange(p.id, e.target.value)}
                required={p.requerido}
                defaultValue=""
              >
                <option value="" disabled>Seleccioná...</option>
                {p.opciones?.map(opt => (
                  <option key={String(opt)} value={opt}>{opt}</option>
                ))}
              </select>
            )}

            {p.tipo === 'multiple' && (
              <div className="flex flex-wrap gap-3">
                {p.opciones?.map(opt => (
                  <label key={String(opt)} className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      value={opt}
                      onChange={(e) => {
                        const selected = respuestas[p.id] || []
                        if (e.target.checked) {
                          handleChange(p.id, [...selected, opt])
                        } else {
                          handleChange(p.id, selected.filter(o => o !== opt))
                        }
                      }}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {p.ayuda && <p className="text-sm text-gray-500 mt-1">{p.ayuda}</p>}
          </div>
        ))}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          disabled={enviando}
        >
          {enviando ? 'Enviando...' : 'Enviar'}
        </button>
      </form>
    </div>
  )
}

export async function getServerSideProps(ctx) {
  return { props: { id: ctx.params.id } }
}
