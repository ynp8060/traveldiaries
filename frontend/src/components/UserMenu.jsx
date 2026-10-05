import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./UserMenu.css";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  // change "access" to whatever key your login saves the JWT under
  const isLoggedIn = !!localStorage.getItem("access");

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setOpen(false);
    navigate("/login");
  };

  const guestItems = [
    { to: "/signup", icon: "bi-person-plus", label: "Sign Up" },
    { to: "/login", icon: "bi-box-arrow-in-right", label: "Login" },
    { to: "/#feedback", icon: "bi-chat-heart", label: "Feedback" },
    { to: "/#destinations", icon: "bi-compass", label: "Destinations" },
  ];

  const userItems = [
    { to: "/#feedback", icon: "bi-chat-heart", label: "Feedback" },
    { to: "/#destinations", icon: "bi-compass", label: "Destinations" },
  ];

  const items = isLoggedIn ? userItems : guestItems;

  return (
    <div className="user-menu-wrap">
      {!isLoggedIn && (
        <Link to="/login" className="user-menu__login-btn">Login</Link>
      )}

      <div className="user-menu" ref={ref}>
        <button
          className="user-menu__avatar"
          onClick={() => setOpen(!open)}
          aria-label="Account menu"
          aria-expanded={open}
        >
          <i className="bi bi-person-fill"></i>
        </button>

        {open && (
          <ul className="user-menu__dropdown">
            {items.map((item) => (
              <li key={item.label}>
                <Link to={item.to} onClick={() => setOpen(false)}>
                  <i className={`bi ${item.icon}`}></i> {item.label}
                </Link>
              </li>
            ))}
            {isLoggedIn && (
              <>
                <li className="user-menu__divider"></li>
                <li>
                  <button onClick={logout}>
                    <i className="bi bi-box-arrow-right"></i> Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}