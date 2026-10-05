import { useNavigate } from 'react-router-dom'
import { isLoggedIn } from '../utils/auth'

export default function DestinationCard({ id, image, title, text, duration }) {
  const navigate = useNavigate()

  const handleLearnMore = () => {
    const target = `/destinations/${id}`
    if (isLoggedIn()) {
      navigate(target)
    } else {
      navigate('/signup', { state: { from: target } })
    }
  }

  return (
    <div className="col">
      <div className="card shadow-sm h-100">
        <img src={image} alt={title} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{text}</p>
          <div className="d-flex justify-content-between align-items-center mt-auto">
            <small className="text-body-secondary d-flex align-items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
              </svg>
              {duration}
            </small>
            <button
              type="button"
              className="btn btn-outline-dark btn-sm"
              onClick={handleLearnMore}
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}