import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import "./DashboardCard.css";

function DashboardCard({ icon: Icon, title, description, onClick, accent }) {
  return (
    <motion.div
      className="dashboard-card"
      style={{ "--accent": accent }}
      onClick={onClick}
      whileHover={{ y: -6, boxShadow: "var(--shadow-lg)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
    >
      <div className="dashboard-card-icon">
        <Icon />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="dashboard-card-link">
        Open Module
        <FaArrowRight />
      </span>
    </motion.div>
  );
}

export default DashboardCard;
