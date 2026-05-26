import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

const MONTHS = ['január','február','március','április','május','június',
                'július','augusztus','szeptember','október','november','december']

export default function FindNames() {
  const navigate = useNavigate()
  const [date, setDate] = useState('')
  const [search, setSearch] = useState(null) // { day, month, label }

  const { data, error, isLoading } = useQuery({
    queryKey: ['nevnapok', search],
    queryFn: async () => {
      const res = await fetch(`http://localhost:8000/api/names/${search.day}/${search.month}`)
      if (!res.ok) throw await res.json()
      return res.json()
    },
    enabled: !!search,
    retry: false
  })

  const handleSearch = () => {
    if (!date) return
    const d = new Date(date)
    setSearch({
      day: d.getDate(),
      month: d.getMonth() + 1,
      label: `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
    })
  }

  return (
    <div className="page">
      <div className="overlay" />
      <div className="content">
        <div className="card">
          <button className="home-icon" onClick={() => navigate('/')}>🏠</button>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
          <button className="btn" onClick={handleSearch}>Keresés</button>

          {search && (
            <>
              <div>
                Névnap/névnapok ({search.label}):
              </div>
              {isLoading && <div>Betöltés...</div>}
              {error && <div className="error">Hiba történt.</div>}
              {data && data.length === 0 && <div className="error">Nincs névnap ezen a napon.</div>}
              {data && data.length > 0 && (
                <ul>
                  {data.map((nev, i) => <li key={i}>{nev}</li>)}
                </ul>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
