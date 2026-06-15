import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHome,
  FaCalculator,
  FaTasks,
  FaMoneyCheckAlt,
  FaUserCircle,
  FaChevronLeft,
  FaChartLine,
} from "react-icons/fa";
import "./Sidebar.css";

const navItems = [
  { to: "/", label: "Dashboard", icon: FaHome, end: true },
  { to: "/greeting", label: "Greeting", icon: FaUserCircle },
  { to: "/calculator", label: "Calculator", icon: FaCalculator },
  { to: "/mortgage", label: "Mortgage Calculator", icon: FaMoneyCheckAlt },
  { to: "/todo", label: "Todo List", icon: FaTasks },
];

function Sidebar({ collapsed, onToggle, mobileOpen, onCloseMobile }) {
  return (
    <>
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={onCloseMobile} />
      )}

      <aside
        className={`sidebar ${collapsed ? "collapsed" : ""} ${
          mobileOpen ? "mobile-open" : ""
        }`}
      >
        <div className="sidebar-top">
          <div className="logo-section">
            <div className="logo-mark">
              <FaChartLine />
            </div>
            {!collapsed && (
              <div className="logo-text">
                <h2>Productivity</h2>
                <span>Dashboard</span>
              </div>
            )}
          </div>

          <button
            className="collapse-btn"
            onClick={onToggle}
            aria-label="Toggle sidebar"
          >
            <FaChevronLeft className={collapsed ? "rotated" : ""} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
              onClick={onCloseMobile}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="active-pill"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="nav-icon">
                    <Icon />
                  </span>
                  {!collapsed && <span className="nav-label">{label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          {!collapsed ? (
            <p>
              Developed by <strong>Yatin Thakkar</strong>
            </p>
          ) : (
            <p className="footer-initial">YT</p>
          )}
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
