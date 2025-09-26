import { useRouter } from 'next/router'
import { useState } from 'react'

export default function Home() {
  const router = useRouter()
  const [id, setId] = useState('')
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-xl shadow p-6 space-y-4">
        <h1 className="text-2xl font-bold">Encuestas Dinámicas</h1>
        <p className="text-sm text-gray-600">
          Pegá el <strong>ID</strong> de la encuesta para verla.
        </p>
        <input
          className="w-full border rounded p-2"
          placeholder="uuid de la encuesta"
          value={id}
          onChange={(e)=>setId(e.target.value)}
        />
        <button
          className="w-full bg-blue-600 text-white rounded p-2 disabled:opacity-50"
          onClick={()=> id && router.push(`/encuesta/${id}`)}
          disabled={!id}
        >
          Abrir encuesta
        </button>
      </div>
    </div>
  )
}
