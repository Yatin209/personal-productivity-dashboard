import { FaBars, FaSun, FaMoon, FaBell, FaUserCircle } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { useClock } from "../hooks/useClock";
import "./Navbar.css";

const PAGE_TITLES = {
  "/": "Dashboard",
  "/greeting": "Greeting",
  "/calculator": "Calculator",
  "/mortgage": "Mortgage Calculator",
  "/todo": "Todo List",
};

function Navbar({ onMenuClick, pathname }) {
  const { theme, toggleTheme } = useTheme();
  const now = useClock(60000);

  const title = PAGE_TITLES[pathname] || "Personal Productivity Dashboard";

  const formattedDate = now.toLocaleDateString("en-IN", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="icon-btn menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle menu"
        >
          <FaBars />
        </button>
        <div>
          <h1 className="navbar-title">{title}</h1>
          <p className="navbar-subtitle">
            Personal Productivity Dashboard
          </p>
        </div>
      </div>

      <div className="navbar-right">
        <span className="navbar-date">{formattedDate}</span>

        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          title="Toggle dark mode"
        >
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </button>

        <button className="icon-btn" aria-label="Notifications" title="Notifications">
          <FaBell />
          <span className="notif-dot" />
        </button>

        <div className="navbar-profile">
          <FaUserCircle className="profile-icon" />
          <span className="profile-name">Yatin</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
