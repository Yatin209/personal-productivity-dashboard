import CountUp from "react-countup";
import { motion } from "framer-motion";
import "./StatCard.css";

function StatCard({ icon: Icon, label, value, suffix = "", accent, decimals = 0 }) {
  return (
    <motion.div
      className="stat-card"
      style={{ "--accent": accent }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="stat-icon">
        <Icon />
      </div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">
          <CountUp
            end={value}
            duration={1.2}
            decimals={decimals}
            separator=","
            suffix={suffix}
          />
        </span>
      </div>
    </motion.div>
  );
}

export default StatCard;
