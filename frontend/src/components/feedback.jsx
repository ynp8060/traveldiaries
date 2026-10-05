import { useEffect, useState } from 'react'

const API_BASE = 'http://127.0.0.1:8000'

const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n)

export default function Feedback() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  const [form, setForm] = useState({ name: '', location: '', message: '', rating: 5 })
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetch(`${API_BASE}/api/feedback/`)
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => setItems(data))
      .catch((err) => {
        console.error(err)
        setLoadError(true)
      })
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: name === 'rating' ? Number(value) : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus(null)
    try {
      const res = await fetch(`${API_BASE}/api/feedback/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        const first = Object.values(data)[0]
        throw new Error(Array.isArray(first) ? first[0] : 'Could not submit feedback.')
      }
      setItems((prev) => [data, ...prev])
      setForm({ name: '', location: '', message: '', rating: 5 })
      setStatus({ type: 'success', text: 'Thank you for your feedback!' })
    } catch (err) {
      setStatus({ type: 'danger', text: err.message || 'Something went wrong.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-light py-5">
      <div className="container">
        <h2 className="fw-bold text-center mb-5">Feedback</h2>

        <div className="row g-5">
          <div className="col-lg-5">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3">Share your experience</h5>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <input
                      className="form-control"
                      name="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      maxLength={100}
                    />
                  </div>
                  <div className="mb-3">
                    <input
                      className="form-control"
                      name="location"
                      placeholder="Trip / location (optional)"
                      value={form.location}
                      onChange={handleChange}
                      maxLength={100}
                    />
                  </div>
                  <div className="mb-3">
                    <select
                      className="form-select"
                      name="rating"
                      value={form.rating}
                      onChange={handleChange}
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                          {stars(n)} ({n})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      name="message"
                      rows={4}
                      placeholder="Write your feedback..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-dark rounded-pill px-4"
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting...' : 'Submit Feedback'}
                  </button>
                  {status && (
                    <div className={`alert alert-${status.type} mt-3 mb-0 py-2`}>{status.text}</div>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            {loading && <p>Loading feedback...</p>}
            {loadError && <p className="text-danger">Could not load feedback right now.</p>}
            {!loading && !loadError && items.length === 0 && (
              <p className="text-body-secondary">No feedback yet. Be the first to share!</p>
            )}

            <div className="d-flex flex-column gap-3" style={{ maxHeight: 460, overflowY: 'auto' }}>
              {items.map((f) => (
                <div className="card border-0 shadow-sm" key={f.id}>
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-2">
                      <div
                        className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center fw-bold me-3"
                        style={{ width: 44, height: 44 }}
                      >
                        {f.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="fw-bold">{f.name}</div>
                        {f.location && (
                          <small className="text-body-secondary">{f.location}</small>
                        )}
                      </div>
                      <div className="ms-auto text-warning">{stars(f.rating)}</div>
                    </div>
                    <p className="mb-0 text-body-secondary">{f.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}