import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaUserCircle,
  FaCalculator,
  FaMoneyCheckAlt,
  FaTasks,
  FaCheckCircle,
  FaClipboardList,
  FaFire,
  FaHistory,
} from "react-icons/fa";
import DashboardCard from "../components/DashboardCard";
import StatCard from "../components/StatCard";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useClock } from "../hooks/useClock";
import "./Dashboard.css";

const cardData = [
  {
    title: "Greeting Component",
    description:
      "A live, personalized welcome with the current time and date.",
    icon: FaUserCircle,
    to: "/greeting",
    accent: "var(--color-primary)",
  },
  {
    title: "Calculator",
    description: "Perform quick arithmetic with a full calculation history.",
    icon: FaCalculator,
    to: "/calculator",
    accent: "var(--color-success)",
  },
  {
    title: "Mortgage Calculator",
    description: "Estimate your EMI, interest, and repayment breakdown.",
    icon: FaMoneyCheckAlt,
    to: "/mortgage",
    accent: "var(--color-warning)",
  },
  {
    title: "Todo List",
    description: "Organize tasks with priorities, due dates, and filters.",
    icon: FaTasks,
    to: "/todo",
    accent: "var(--color-purple)",
  },
];

function getGreeting(hour) {
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function Dashboard() {
  const navigate = useNavigate();
  const now = useClock(60000);

  const [tasks] = useLocalStorage("ppd-tasks", []);
  const [calcHistory] = useLocalStorage("ppd-calc-history", []);
  const [mortgageHistory] = useLocalStorage("ppd-mortgage-history", []);

  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = tasks.length - completedTasks;
  const highPriorityPending = tasks.filter(
    (t) => !t.completed && t.priority === "High",
  ).length;

  const greeting = getGreeting(now.getHours());

  const formattedDate = now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="dashboard">
      <motion.div
        className="welcome-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="welcome-text">
          <span className="welcome-badge">{formattedDate}</span>
          <h1>
            {greeting}, <span className="highlight">Yatin</span> 👋
          </h1>
          <p>
            Here&apos;s a quick overview of your productivity tools and
            recent activity.
          </p>
        </div>
        <div className="welcome-avatar">
          <FaUserCircle />
        </div>
      </motion.div>

      <div className="stats-grid">
        <StatCard
          icon={FaClipboardList}
          label="Total Tasks"
          value={tasks.length}
          accent="var(--color-primary)"
        />
        <StatCard
          icon={FaCheckCircle}
          label="Completed Tasks"
          value={completedTasks}
          accent="var(--color-success)"
        />
        <StatCard
          icon={FaFire}
          label="High Priority Pending"
          value={highPriorityPending}
          accent="var(--color-danger)"
        />
        <StatCard
          icon={FaHistory}
          label="Saved Calculations"
          value={calcHistory.length + mortgageHistory.length}
          accent="var(--color-purple)"
        />
      </div>

      <div className="section-heading">
        <h2>Quick Access</h2>
        <p>Jump straight into any of your productivity modules.</p>
      </div>

      <div className="dashboard-cards">
        {cardData.map((card) => (
          <DashboardCard
            key={card.to}
            icon={card.icon}
            title={card.title}
            description={card.description}
            accent={card.accent}
            onClick={() => navigate(card.to)}
          />
        ))}
      </div>

      {pendingTasks > 0 && (
        <motion.div
          className="dashboard-banner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          You have <strong>{pendingTasks}</strong> pending task
          {pendingTasks > 1 ? "s" : ""}. Visit the{" "}
          <span className="banner-link" onClick={() => navigate("/todo")}>
            Todo List
          </span>{" "}
          to stay on track.
        </motion.div>
      )}
    </div>
  );
}

export default Dashboard;
