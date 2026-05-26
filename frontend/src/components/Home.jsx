import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <div className="overlay" />
      <div className="content">
        <h1>Névnapkereső</h1>
        <button className="btn" onClick={() => navigate('/nevnapok')}>
          Keresés dátum szerint
        </button>
        <button className="btn" onClick={() => navigate('/datum')}>
          Keresés név szerint
        </button>
      </div>
    </div>
  )
}
