import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import "./AppLayout.css";

function AppLayout({ children }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="layout">
      <header className="layout__header">
        <Link className="layout__brand" to="/questions">
          <span className="layout__brand-mark">IV</span>
          <div>
            <strong>IVOverflow</strong>
          </div>
        </Link>

        <nav className="layout__nav">
          <NavLink
            className={({ isActive }) =>
              `layout__link ${isActive ? "layout__link--active" : ""}`
            }
            to="/questions"
          >
            Questions
          </NavLink>
          <div className="layout__user">
            <span>{user?.nickname}</span>
            <button className="layout__logout" onClick={handleLogout} type="button">
              Logout
            </button>
          </div>
        </nav>
      </header>

      <main className="layout__main">{children}</main>
    </div>
  );
}

export default AppLayout;
