import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

const API_BASE = 'http://127.0.0.1:8000/api'

export default function DestinationDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [dest, setDest] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE}/destinations/${id}/`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('access')}` },
        })

        if (res.status === 401) {
          // Token missing or expired: clear it and ask the user to log in again
          localStorage.removeItem('access')
          localStorage.removeItem('refresh')
          localStorage.removeItem('user')
          navigate('/login', { state: { from: `/destinations/${id}` }, replace: true })
          return
        }

        if (!res.ok) throw new Error('Request failed')
        setDest(await res.json())
      } catch (err) {
        setError('Could not load this destination. Is the backend running?')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, navigate])

  if (loading) return <div className="container py-5">Loading...</div>
  if (error) return <div className="container py-5 alert alert-danger">{error}</div>

  return (
    <div className="container py-5">
      <Link to="/" className="text-decoration-none text-dark">← Back to destinations</Link>

      <div className="row g-4 mt-2">
        <div className="col-lg-6">
          {dest.image && (
            <img src={dest.image} alt={dest.title} className="img-fluid rounded" />
          )}
        </div>

        <div className="col-lg-6">
          <h1 className="fw-bold">{dest.title}</h1>
          <p className="text-body-secondary">{dest.duration}</p>
          <p>{dest.overview || dest.text}</p>

          <ul className="list-unstyled">
            {dest.best_time && (
              <li><strong>Best time to visit:</strong> {dest.best_time}</li>
            )}
            {dest.price && (
              <li><strong>Price:</strong> {dest.price}</li>
            )}
          </ul>
        </div>
      </div>

      {dest.highlights?.length > 0 && (
        <div className="mt-5">
          <h3 className="fw-bold">Highlights</h3>
          <ul>
            {dest.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      )}

      {dest.itinerary?.length > 0 && (
        <div className="mt-4">
          <h3 className="fw-bold">Itinerary</h3>
          {dest.itinerary.map((d) => (
            <div key={d.day} className="border rounded p-3 mb-2">
              <strong>Day {d.day}: {d.title}</strong>
              <p className="mb-0 text-body-secondary">{d.details}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}