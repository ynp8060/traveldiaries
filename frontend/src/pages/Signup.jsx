import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

const API_BASE = 'http://127.0.0.1:8000/api'

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  // Page the user originally wanted (e.g. /destinations/1). Falls back to home.
  const redirectTo = location.state?.from || '/'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/signup/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || data.detail || data.message || 'Signup failed. Please try again.')
        return
      }
      localStorage.setItem('access', data.tokens.access)
      localStorage.setItem('refresh', data.tokens.refresh)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError('Cannot reach the server. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid p-0">
      <div className="row g-0" style={{ minHeight: 'calc(100vh - 82px)' }}>
        {/* Left: photo panel */}
        <div
          className="col-md-6 d-none d-md-flex align-items-end position-relative text-white p-5"
          style={{
            backgroundImage: 'url(https://picsum.photos/seed/signupjourney/900/1200)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.05))' }}
          ></div>
          <div className="position-relative">
            <h2 className="fw-bold">Your next trip starts here.</h2>
            <p className="mb-0">Save destinations, build itineraries, and plan your escape.</p>
          </div>
        </div>

        {/* Right: form panel */}
        <div className="col-md-6 d-flex align-items-center justify-content-center bg-white p-4">
          <div style={{ maxWidth: 380, width: '100%' }}>
            <Link to="/" className="text-decoration-none text-dark fw-bold fs-5 d-block mb-4">
              ✈ Travel Diaries
            </Link>

            <h1 className="fw-bold mb-1">Sign Up</h1>
            <p className="text-body-secondary mb-4">Join and start planning your next adventure.</p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label small fw-medium">Name</label>
                <div className="input-group">
                  <span className="input-group-text bg-white">🧳</span>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label small fw-medium">Email</label>
                <div className="input-group">
                  <span className="input-group-text bg-white">✉️</span>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label small fw-medium">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-white">🔒</span>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                  />
                </div>
              </div>

              {error && <div className="alert alert-danger py-2 small">{error}</div>}

              <button className="btn btn-dark w-100 rounded-pill py-2 fw-medium" type="submit" disabled={loading}>
                {loading ? 'Creating account...' : 'Sign Up'}
              </button>
            </form>

            <p className="text-center text-body-secondary mt-4 mb-0">
              Already have an account?{' '}
              <Link
                to="/login"
                state={{ from: redirectTo }}
                className="text-dark fw-medium text-decoration-none"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}