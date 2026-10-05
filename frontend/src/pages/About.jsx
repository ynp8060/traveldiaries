import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function About() {
  useEffect(() => {
    document.title = 'About|Travel Diaries'
  }, [])

  return (
    <>
      {/* Hero banner */}
      <div className="container-fluid px-0 position-relative">
        <img
          src="https://picsum.photos/seed/aboutus/1600/500"
          className="d-block w-100"
          style={{ objectFit: 'cover', maxHeight: 420 }}
          alt="Travel Diaries team on the road"
        />
        <div
          className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center text-white"
          style={{ background: 'rgba(0,0,0,0.45)' }}
        >
          <h1 className="fw-bold">About Travel Diaries</h1>
          <p className="lead mb-0">Stories, guides and itineraries for the curious traveler</p>
        </div>
      </div>

      {/* Our story */}
      <div className="container my-5">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <img
              src="https://picsum.photos/seed/ourstory/800/600"
              className="img-fluid rounded shadow-sm"
              alt="Our story"
            />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">Our Story</h2>
            <p>
              Travel Diaries started as a simple notebook of places we'd been and
              wanted to go back to. What began as a personal habit turned into a
              small project to help other travelers discover the same
              turquoise lakes, quiet alleyways, and sunsets we couldn't stop
              thinking about.
            </p>
            <p>
              We're not a big agency — just a small team who believes travel
              should feel personal, well-planned, and a little bit spontaneous
              at the same time.
            </p>
          </div>
        </div>
      </div>

      {/* Why travel with us */}
      <div className="bg-light py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Why Travel With Us</h2>
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <div className="fs-1 mb-3">🧭</div>
                <h5 className="fw-bold">Explore</h5>
                <p className="text-body-secondary mb-0">
                  Hand-picked destinations, from bucket-list icons to quiet
                  hidden gems most guides skip over.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <div className="fs-1 mb-3">🤝</div>
                <h5 className="fw-bold">Connect</h5>
                <p className="text-body-secondary mb-0">
                  Real trip notes and tips from travelers, not just stock
                  descriptions.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 bg-white rounded shadow-sm h-100">
                <div className="fs-1 mb-3">✨</div>
                <h5 className="fw-bold">Inspire</h5>
                <p className="text-body-secondary mb-0">
                  Enough detail to plan confidently, with room left for your
                  own detours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container my-5">
        <div className="row text-center g-4">
          <div className="col-6 col-md-3">
            <h2 className="fw-bold mb-0">40+</h2>
            <p className="text-body-secondary">Countries covered</p>
          </div>
          <div className="col-6 col-md-3">
            <h2 className="fw-bold mb-0">12k+</h2>
            <p className="text-body-secondary">Happy travelers</p>
          </div>
          <div className="col-6 col-md-3">
            <h2 className="fw-bold mb-0">300+</h2>
            <p className="text-body-secondary">Trips planned</p>
          </div>
          <div className="col-6 col-md-3">
            <h2 className="fw-bold mb-0">5</h2>
            <p className="text-body-secondary">Years on the road</p>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="container my-5">
        <h2 className="fw-bold text-center mb-5">Meet the Team</h2>
        <div className="row g-4 justify-content-center">
          {[
            { name: 'Nihal Patel', role: 'Founder & Trip Planner', seed: 'person1' },
            { name: 'Aman Patel', role: 'Destination Researcher', seed: 'person2' },
            { name: 'Yatri Patel', role: 'Content & Photography', seed: 'person3' },
          ].map((member) => (
            <div className="col-md-4 col-sm-6" key={member.name}>
              <div className="card shadow-sm h-100 text-center border-0">
                <img
                  src={`https://picsum.photos/seed/${member.seed}/400/400`}
                  className="card-img-top"
                  alt={member.name}
                />
                <div className="card-body">
                  <h5 className="card-title mb-1">{member.name}</h5>
                  <p className="text-body-secondary mb-0">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to action */}
      <div className="bg-dark text-white text-center py-5">
        <h2 className="fw-bold mb-3">Ready to plan your next trip?</h2>
        <p className="lead mb-4">Tell us where you want to go and we'll help you get there.</p>
        <Link to="/contact" className="btn btn-light btn-lg rounded-pill px-4">
          Get in touch
        </Link>
      </div>
    </>
  )
}
