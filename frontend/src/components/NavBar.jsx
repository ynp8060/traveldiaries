import { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'

export default function NavBar() {
  const navigate = useNavigate()
  const location = useLocation() // re-renders the navbar on every page change, so it notices login/logout
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  let user = null
  try {
    user = JSON.parse(localStorage.getItem('user'))
  } catch {
    user = null
  }
  const isLoggedIn = Boolean(localStorage.getItem('access') && user)

  // close the dropdown when clicking anywhere outside it
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // close the dropdown on every page change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // scroll to #destinations when the URL has a hash
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [location])

  const closeMenu = () => setMenuOpen(false)

  const handleLogout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    localStorage.removeItem('user')
    closeMenu()
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top py-3">
      <div className="container-fluid px-4">
        <NavLink className="navbar-brand fw-bold fs-4 text-dark" to="/">
          Travel Diaries
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/" end>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/about">About us</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/services">Services</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-medium" to="/contact">Contact us</NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
            <div className="dropdown" ref={menuRef}>
              <button
                className="avatar-btn"
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Account menu"
              >
                <i className="bi bi-person-fill"></i>
              </button>

              <ul
                className={`dropdown-menu dropdown-menu-end shadow border-0 rounded-4 p-2 ${menuOpen ? 'show' : ''}`}
                style={{ right: 0, left: 'auto', top: '100%', marginTop: '0.5rem' }}
              >
                {isLoggedIn && (
                  <>
                    <li className="px-3 py-2 fw-semibold">Hi, {user.name}</li>
                    <li><hr className="dropdown-divider" /></li>
                  </>
                )}

                {!isLoggedIn && (
                  <>
                    <li>
                      <NavLink className="dropdown-item rounded-3" to="/signup" onClick={closeMenu}>
                        <i className="bi bi-person-plus me-2"></i>Sign Up
                      </NavLink>
                    </li>
                    <li>
                      <NavLink className="dropdown-item rounded-3" to="/login" onClick={closeMenu}>
                        <i className="bi bi-box-arrow-in-right me-2"></i>Login
                      </NavLink>
                    </li>
                  </>
                )}

                <li>
                  <NavLink className="dropdown-item rounded-3" to="/feedback" onClick={closeMenu}>
                    <i className="bi bi-chat-heart me-2"></i>Feedback
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item rounded-3" to="/#destinations" onClick={closeMenu}>
                    <i className="bi bi-compass me-2"></i>Destinations
                  </NavLink>
                </li>

                {isLoggedIn && (
                  <>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item rounded-3" onClick={handleLogout}>
                        <i className="bi bi-box-arrow-right me-2"></i>Logout
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}