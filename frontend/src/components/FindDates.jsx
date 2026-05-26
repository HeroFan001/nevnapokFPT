import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

const MONTHS = ['január','február','március','április','május','június',
                'július','augusztus','szeptember','október','november','december']

export default function FindDates() {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [name, setName] = useState(null)

  // Dátumok lekérése
  const { data: dates, error: datesError, isLoading: datesLoading } = useQuery({
    queryKey: ['dates', name],
    queryFn: async () => {
      const res = await fetch(`http://localhost:8000/api/dates/${encodeURIComponent(name)}`)
      if (!res.ok) throw await res.json()
      return res.json()
    },
    enabled: !!name,
    retry: false
  })

  // Névinfo lekérése – csak ha van dátum eredmény
  const { data: info } = useQuery({
    queryKey: ['info', name],
    queryFn: async () => {
      const res = await fetch(`http://localhost:8000/api/info/${encodeURIComponent(name)}`)
      if (!res.ok) return null
      return res.json()
    },
    enabled: !!name && !!dates && dates.length > 0,
    retry: false
  })

  const handleSearch = () => {
    if (!input.trim()) return
    setName(input.trim())
  }

  return (
    <div className="page">
      <div className="overlay" />
      <div className="content">
        <div className="card">
          <button className="home-icon" onClick={() => navigate('/')}>🏠</button>
          <input
            type="text"
            placeholder="Írd be a nevet..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button className="btn" onClick={handleSearch}>Keresés</button>

          {name && (
            <>
              {datesLoading && <div>Betöltés...</div>}
              {datesError && <div className="error">Nincs ilyen név!</div>}
              {dates && dates.length > 0 && (
                <>
                  <ul>
                    {dates.map((d, i) => (
                      <li key={i}>
                        {MONTHS[d.month - 1]}-{d.day}
                      </li>
                    ))}
                  </ul>
                  {info && (
                    <div className="info-box">{info.descr}</div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
