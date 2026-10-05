import { useEffect, useState } from 'react'
import { submitContact } from '../api'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    document.title = 'Contact|Travel Diaries'
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await submitContact(form)
      setSubmitted(true)
      setForm({ name: '', email: '', phone: '' })
    } catch {
      setError('Something went wrong submitting the form.')
    }
  }

  return (
    <>
      {/* Hero banner */}
      <div className="container-fluid px-0 position-relative">
        <img
          src="https://picsum.photos/seed/contacttravel/1600/500"
          className="d-block w-100"
          style={{ objectFit: 'cover', maxHeight: 420 }}
          alt="Get in touch with Travel Diaries"
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center text-white"
          style={{ background: 'rgba(0,0,0,0.45)' }}
        >
          <h1 className="fw-bold">Contact Us</h1>
          <p className="lead mb-0">Have a trip in mind? We'd love to help you plan it.</p>
        </div>
      </div>

      {/* Form */}
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-6">
            {submitted && (
              <div className="alert alert-success">Thanks! Your message has been received.</div>
            )}
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-medium">Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-medium">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-4">
                <label htmlFor="phone" className="form-label fw-medium">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <button className="btn btn-dark w-100 rounded-pill py-2 fw-medium" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}