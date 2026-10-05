import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API_BASE = 'http://127.0.0.1:8000'

const STEPS = [
  { title: 'Tell us your dream trip', text: 'Share where you want to go, when, and roughly what you want to spend.' },
  { title: 'We plan the details', text: 'We put together an itinerary, bookings, and local tips tailored to you.' },
  { title: 'You travel, stress-free', text: 'Everything is confirmed ahead of time, and support is one message away.' },
]

// Works whether the API returns a full URL or a relative /media/... path
const imgUrl = (src) => (!src ? null : src.startsWith('http') ? src : `${API_BASE}${src}`)

export default function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    document.title = 'Services|Travel Diaries'

    fetch(`${API_BASE}/api/services/`)
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => setServices(data))
      .catch((err) => {
        console.error(err)
        setError(true)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      {/* Hero banner */}
      <div className="container-fluid px-0 position-relative">
        <img
          src="https://picsum.photos/seed/servicesbanner/1600/500"
          className="d-block w-100"
          style={{ objectFit: 'cover', maxHeight: 420 }}
          alt="Travel planning services"
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center text-white"
          style={{ background: 'rgba(0,0,0,0.45)' }}
        >
          <h1 className="fw-bold">Our Services</h1>
          <p className="lead mb-0">Everything you need to go from idea to itinerary</p>
        </div>
      </div>

      {/* Services grid (from backend) */}
      <div className="container my-5">
        {loading && <p className="text-center">Loading services...</p>}
        {error && (
          <p className="text-center text-danger">
            Could not load services. Please try again later.
          </p>
        )}
        {!loading && !error && services.length === 0 && (
          <p className="text-center text-body-secondary">No services available right now.</p>
        )}

        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-6 col-lg-4" key={service.id}>
              <div className="card shadow-sm h-100 border-0">
                {imgUrl(service.image_url) && (
                  <img
                    src={imgUrl(service.image_url)}
                    className="card-img-top"
                    alt={service.title}
                    style={{ height: 220, objectFit: 'cover' }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title fw-bold">{service.title}</h5>
                  <p className="card-text text-body-secondary">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="bg-light py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">How It Works</h2>
          <div className="row g-4 text-center">
            {STEPS.map((step, i) => (
              <div className="col-md-4" key={step.title}>
                <div
                  className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center mx-auto mb-3 fw-bold"
                  style={{ width: 48, height: 48 }}
                >
                  {i + 1}
                </div>
                <h5 className="fw-bold">{step.title}</h5>
                <p className="text-body-secondary mb-0">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="bg-dark text-white text-center py-5">
        <h2 className="fw-bold mb-3">Ready to get started?</h2>
        <p className="lead mb-4">Tell us about your next trip and we'll take it from there.</p>
        <Link to="/contact" className="btn btn-light btn-lg rounded-pill px-4">
          Contact Us
        </Link>
      </div>
    </>
  )
}