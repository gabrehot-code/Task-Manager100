import React, { useEffect, useRef, useState } from "react";
import TaskInput from "./components/TaskInput.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterControls from "./components/FilterControls.jsx";
import "./App.css";

const LOCAL_STORAGE_KEY = "task-manager.tasks.v1";
const SAVE_DEBOUNCE_MS = 250;

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // 'all' | 'active' | 'completed'
  const saveTimeoutRef = useRef(null);

  // Load tasks from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setTasks(parsed);
      }
    } catch (e) {
      // If parsing fails, start with empty list (don't crash the app)
      console.error("Failed to read tasks from localStorage:", e);
      setTasks([]);
    }
  }, []);

  // Debounced save to localStorage whenever tasks change
  useEffect(() => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);

    saveTimeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
      } catch (e) {
        console.error("Failed to save tasks to localStorage:", e);
      }
    }, SAVE_DEBOUNCE_MS);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = null;
      }
    };
  }, [tasks]);

  // Sync tasks across tabs/windows using the storage event
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key !== LOCAL_STORAGE_KEY) return;
      try {
        const newVal = e.newValue;
        if (!newVal) {
          setTasks([]);
          return;
        }
        const parsed = JSON.parse(newVal);
        if (Array.isArray(parsed)) {
          // Only update if different reference/length to avoid unnecessary re-renders
          setTasks((current) => {
            const same =
              Array.isArray(current) &&
              current.length === parsed.length &&
              current.every((t, i) => t.id === parsed[i].id && t.text === parsed[i].text && t.completed === parsed[i].completed);
            return same ? current : parsed;
          });
        }
      } catch (err) {
        console.error("Failed to parse tasks from storage event:", err);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const addTask = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTask = {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      text: trimmed,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const editTask = (id, newText) => {
    const trimmed = newText.trim();
    if (!trimmed) return; // keep existing text if empty edit
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const remainingCount = tasks.filter((t) => !t.completed).length;

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="app-root">
      <main className="task-card" aria-labelledby="app-title">
        <h1 id="app-title" className="app-title">
          Task Manager
        </h1>

        <TaskInput onAddTask={addTask} />

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={deleteTask}
        />

        <FilterControls
          currentFilter={filter}
          onChangeFilter={setFilter}
          remainingCount={remainingCount}
          onClearCompleted={clearCompleted}
          hasCompleted={tasks.some((t) => t.completed)}
        />
      </main>

      <footer className="app-footer">
        <p>
          Built with React 19 + Vite — LocalStorage persistence — Component-driven
          structure
        </p>
      </footer>
    </div>
  );
}