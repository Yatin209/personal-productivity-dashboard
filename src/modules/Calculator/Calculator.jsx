import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaMinus,
  FaTimes,
  FaDivide,
  FaTrash,
  FaCalculator,
  FaHistory,
} from "react-icons/fa";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import PageHeader from "../../components/PageHeader";
import "./Calculator.css";

const OPERATORS = {
  "+": { symbol: "+", className: "add-btn", icon: FaPlus, label: "Add" },
  "-": {
    symbol: "-",
    className: "subtract-btn",
    icon: FaMinus,
    label: "Subtract",
  },
  "*": {
    symbol: "×",
    className: "multiply-btn",
    icon: FaTimes,
    label: "Multiply",
  },
  "/": {
    symbol: "÷",
    className: "divide-btn",
    icon: FaDivide,
    label: "Divide",
  },
};

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);
  const [history, setHistory] = useLocalStorage("ppd-calc-history", []);

  const calculate = useCallback(
    (operator) => {
      if (num1 === "" || num2 === "") {
        setResult("Please enter both numbers");
        setIsError(true);
        return;
      }

      const a = Number(num1);
      const b = Number(num2);
      const { symbol } = OPERATORS[operator];

      let ans;

      switch (operator) {
        case "+":
          ans = a + b;
          break;
        case "-":
          ans = a - b;
          break;
        case "*":
          ans = a * b;
          break;
        case "/":
          if (b === 0) {
            setResult("Cannot divide by zero");
            setIsError(true);
            return;
          }
          ans = Number((a / b).toFixed(4));
          break;
        default:
          return;
      }

      const text = `${a} ${symbol} ${b} = ${ans}`;
      setResult(ans);
      setIsError(false);
      setHistory((prev) => [
        { text, timestamp: Date.now() },
        ...prev,
      ].slice(0, 20));
    },
    [num1, num2, setHistory],
  );

  const clearAll = useCallback(() => {
    setNum1("");
    setNum2("");
    setResult("");
    setIsError(false);
  }, []);

  const clearHistory = () => setHistory([]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.target.tagName === "INPUT") return;

      if (["+", "-", "*", "/"].includes(e.key)) {
        calculate(e.key);
      } else if (e.key === "Escape") {
        clearAll();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [calculate, clearAll]);

  return (
    <div className="calculator-page">
      <PageHeader
        icon={FaCalculator}
        title="Calculator"
        subtitle="Perform arithmetic calculations with keyboard support and history."
      />

      <div className="calculator-grid">
        <motion.div
          className="calculator-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="calc-inputs">
            <div className="calc-input-group">
              <label htmlFor="num1">First Number</label>
              <input
                id="num1"
                type="number"
                placeholder="0"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
              />
            </div>

            <div className="calc-input-group">
              <label htmlFor="num2">Second Number</label>
              <input
                id="num2"
                type="number"
                placeholder="0"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
              />
            </div>
          </div>

          <div className="button-grid">
            {Object.entries(OPERATORS).map(([key, op]) => {
              const Icon = op.icon;
              return (
                <motion.button
                  key={key}
                  className={`calc-btn ${op.className}`}
                  onClick={() => calculate(key)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Icon />
                  {op.label}
                </motion.button>
              );
            })}
          </div>

          <motion.button
            className="clear-btn"
            onClick={clearAll}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaTrash />
            Clear All
          </motion.button>

          <AnimatePresence mode="wait">
            <motion.div
              key={String(result)}
              className={`result-card ${isError ? "error" : ""}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <h3>Result</h3>
              <h1>{result === "" ? "0" : result}</h1>
            </motion.div>
          </AnimatePresence>

          <p className="keyboard-hint">
            Tip: use <kbd>+</kbd> <kbd>-</kbd> <kbd>*</kbd> <kbd>/</kbd> on
            your keyboard, and <kbd>Esc</kbd> to clear.
          </p>
        </motion.div>

        <motion.div
          className="history-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="history-header">
            <h2>
              <FaHistory /> History
            </h2>
            {history.length > 0 && (
              <button className="history-clear" onClick={clearHistory}>
                Clear
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="empty">No calculations yet</p>
          ) : (
            <div className="history-list">
              <AnimatePresence>
                {history.map((item) => (
                  <motion.div
                    key={item.timestamp}
                    className="history-item"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.text}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default Calculator;
