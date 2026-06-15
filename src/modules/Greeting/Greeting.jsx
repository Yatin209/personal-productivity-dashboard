import { motion } from "framer-motion";
import { FaUserCircle, FaClock, FaCalendarAlt, FaSun } from "react-icons/fa";
import { useClock } from "../../hooks/useClock";
import PageHeader from "../../components/PageHeader";
import "./Greeting.css";

const NAME = "Yatin Thakkar";

function getGreeting(hour) {
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function Greeting() {
  const now = useClock(1000);

  const greeting = getGreeting(now.getHours());
  const currentTime = now.toLocaleTimeString("en-IN");
  const currentDate = now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="greeting-page">
      <PageHeader
        icon={FaSun}
        title="Greeting"
        subtitle="A personalized, time-aware welcome message."
      />

      <motion.div
        className="greeting-card"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <motion.div
          className="profile-avatar"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
        >
          <FaUserCircle />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {greeting}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {NAME}
        </motion.h2>

        <motion.p
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Welcome back to your professional dashboard
        </motion.p>

        <motion.div
          className="info-container"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="info-box">
            <FaClock className="info-icon" />
            <div>
              <h4>Current Time</h4>
              <p className="live-clock">{currentTime}</p>
            </div>
          </div>

          <div className="info-box">
            <FaCalendarAlt className="info-icon" />
            <div>
              <h4>Today&apos;s Date</h4>
              <p>{currentDate}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Greeting;
