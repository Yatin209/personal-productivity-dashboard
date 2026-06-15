import { useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  FaMoneyBillWave,
  FaPercent,
  FaCalendarAlt,
  FaHistory,
  FaTrash,
  FaHome,
} from "react-icons/fa";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import PageHeader from "../../components/PageHeader";
import "./MortgageCalculator.css";

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const COLORS = ["#2563eb", "#f59e0b"];

function MortgageCalculator() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [years, setYears] = useState("");
  const [emi, setEmi] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useLocalStorage("ppd-mortgage-history", []);

  function calculateEMI() {
    const p = Number(loanAmount);
    const r = Number(interestRate) / 12 / 100;
    const n = Number(years) * 12;

    if (!p || !r || !n) {
      setError("Please enter valid values for all fields");
      setEmi(null);
      setTotalPayment(null);
      setTotalInterest(null);
      return;
    }

    setError("");

    const monthlyEMI = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = monthlyEMI * n;
    const interest = total - p;

    setEmi(monthlyEMI);
    setTotalPayment(total);
    setTotalInterest(interest);

    setHistory((prev) => [
      {
        id: Date.now(),
        loanAmount: p,
        interestRate: Number(interestRate),
        years: Number(years),
        emi: monthlyEMI,
        totalPayment: total,
        totalInterest: interest,
      },
      ...prev,
    ].slice(0, 10));
  }

  function clearHistory() {
    setHistory([]);
  }

  const chartData =
    emi !== null
      ? [
          { name: "Principal", value: Number(loanAmount) },
          { name: "Interest", value: totalInterest },
        ]
      : [];

  return (
    <div className="mortgage-page">
      <PageHeader
        icon={FaHome}
        title="Mortgage Calculator"
        subtitle="Estimate your monthly EMI, total interest, and repayment breakdown."
      />

      <div className="mortgage-grid">
        <motion.div
          className="mortgage-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="input-group">
            <FaMoneyBillWave className="input-icon" />
            <div className="input-field">
              <label>Loan Amount (₹)</label>
              <input
                type="number"
                placeholder="e.g. 2500000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <FaPercent className="input-icon" />
            <div className="input-field">
              <label>Interest Rate (% per annum)</label>
              <input
                type="number"
                placeholder="e.g. 8.5"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <FaCalendarAlt className="input-icon" />
            <div className="input-field">
              <label>Loan Duration (Years)</label>
              <input
                type="number"
                placeholder="e.g. 20"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="mortgage-error">{error}</p>}

          <motion.button
            className="calculate-btn"
            onClick={calculateEMI}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Calculate EMI
          </motion.button>

          <div className="summary-grid">
            <motion.div
              className="summary-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3>Monthly EMI</h3>
              <h1>{emi !== null ? formatCurrency(emi) : "₹0"}</h1>
            </motion.div>

            <motion.div
              className="summary-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <h3>Total Interest</h3>
              <h1>{totalInterest !== null ? formatCurrency(totalInterest) : "₹0"}</h1>
            </motion.div>

            <motion.div
              className="summary-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h3>Total Payment</h3>
              <h1>{totalPayment !== null ? formatCurrency(totalPayment) : "₹0"}</h1>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="chart-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h2>Payment Breakdown</h2>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              Enter loan details to see your payment breakdown.
            </div>
          )}
        </motion.div>
      </div>

      <motion.div
        className="mortgage-history-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
      >
        <div className="history-header">
          <h2>
            <FaHistory /> Previous Calculations
          </h2>
          {history.length > 0 && (
            <button className="history-clear" onClick={clearHistory}>
              <FaTrash /> Clear
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="empty">No previous calculations yet</p>
        ) : (
          <div className="mortgage-history-table">
            <div className="table-row table-header">
              <span>Loan Amount</span>
              <span>Rate</span>
              <span>Years</span>
              <span>EMI</span>
              <span>Total Payment</span>
            </div>
            {history.map((item) => (
              <div className="table-row" key={item.id}>
                <span>{formatCurrency(item.loanAmount)}</span>
                <span>{item.interestRate}%</span>
                <span>{item.years} yrs</span>
                <span>{formatCurrency(item.emi)}</span>
                <span>{formatCurrency(item.totalPayment)}</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default MortgageCalculator;
