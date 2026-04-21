// src/components/Layout.jsx
import { Outlet, NavLink } from "react-router-dom";

function Layout() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1>English Quiz</h1>
          <nav>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Trang chủ
            </NavLink>
            <NavLink
              to="/about-us"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Giới thiệu
            </NavLink>
            <NavLink
              to="/exercises"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Bài tập
            </NavLink>
            <NavLink
              to="/history"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Lịch sử
            </NavLink>
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="footer">
        <div className="container">
          <p>© 2026 English Quiz - Bài thực hành 2 ReactJS</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
