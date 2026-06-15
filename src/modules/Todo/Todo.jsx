import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheck,
  FaSearch,
  FaTasks,
  FaInbox,
  FaUndo,
} from "react-icons/fa";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import PageHeader from "../../components/PageHeader";
import "./Todo.css";

const PRIORITIES = ["High", "Medium", "Low"];
const FILTERS = ["All", "Completed", "Pending"];

function Todo() {
  const [tasks, setTasks] = useLocalStorage("ppd-tasks", []);
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  function addTask() {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
      priority,
      dueDate,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTask("");
    setPriority("Medium");
    setDueDate("");
    toast.success("Task added");
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast.info("Task deleted");
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  function startEdit(id, text) {
    setEditId(id);
    setEditValue(text);
  }

  function saveEdit() {
    if (editValue.trim() === "") return;

    setTasks((prev) =>
      prev.map((t) =>
        t.id === editId ? { ...t, text: editValue.trim() } : t,
      ),
    );
    setEditId(null);
    setEditValue("");
  }

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesSearch = t.text
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Completed" && t.completed) ||
        (filter === "Pending" && !t.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = totalCount - completedCount;

  return (
    <div className="todo-page">
      <PageHeader
        icon={FaTasks}
        title="Todo List"
        subtitle="Manage your daily tasks with priorities, due dates, and filters."
      />

      <motion.div
        className="todo-stats"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="todo-stat">
          <span className="todo-stat-value">{totalCount}</span>
          <span className="todo-stat-label">Total</span>
        </div>
        <div className="todo-stat">
          <span className="todo-stat-value">{completedCount}</span>
          <span className="todo-stat-label">Completed</span>
        </div>
        <div className="todo-stat">
          <span className="todo-stat-value">{pendingCount}</span>
          <span className="todo-stat-label">Pending</span>
        </div>
      </motion.div>

      <motion.div
        className="todo-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
      >
        <div className="todo-input-section">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="todo-select"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p} Priority
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="todo-date"
          />

          <motion.button
            className="add-task-btn"
            onClick={addTask}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaPlus /> Add
          </motion.button>
        </div>

        <div className="todo-controls">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`filter-tab ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="task-list">
          <AnimatePresence>
            {filteredTasks.length === 0 ? (
              <motion.div
                className="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <FaInbox className="empty-icon" />
                <p>No tasks found</p>
                <span>
                  {tasks.length === 0
                    ? "Add a task above to get started."
                    : "Try adjusting your search or filter."}
                </span>
              </motion.div>
            ) : (
              filteredTasks.map((t) => (
                <motion.div
                  key={t.id}
                  className={`task-item ${t.completed ? "completed" : ""}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  layout
                >
                  {editId === t.id ? (
                    <div className="task-edit-row">
                      <input
                        className="edit-input"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                        autoFocus
                      />
                      <button className="save-btn" onClick={saveEdit}>
                        Save
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        className={`check-circle ${
                          t.completed ? "checked" : ""
                        }`}
                        onClick={() => toggleComplete(t.id)}
                        aria-label="Toggle complete"
                      >
                        {t.completed && <FaCheck />}
                      </button>

                      <div className="task-info">
                        <h3>{t.text}</h3>
                        <div className="task-meta">
                          <span className={`badge badge-${t.priority.toLowerCase()}`}>
                            {t.priority}
                          </span>
                          {t.dueDate && (
                            <span className="due-date">Due: {t.dueDate}</span>
                          )}
                        </div>
                      </div>

                      <div className="task-buttons">
                        <button
                          className="icon-action edit"
                          onClick={() => startEdit(t.id, t.text)}
                          aria-label="Edit task"
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="icon-action complete"
                          onClick={() => toggleComplete(t.id)}
                          aria-label="Toggle complete"
                        >
                          {t.completed ? <FaUndo /> : <FaCheck />}
                        </button>
                        <button
                          className="icon-action delete"
                          onClick={() => deleteTask(t.id)}
                          aria-label="Delete task"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

export default Todo;
