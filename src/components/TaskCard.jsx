import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineTrash, HiOutlineSearch, HiFilter } from "react-icons/hi";
import { useState } from "react";

const categoryColors = {
  quran: "bg-emerald-glow/10 text-emerald-glow border-emerald-glow/20",
  ibadah: "bg-cyan-neon/10 text-cyan-neon border-cyan-neon/20",
  study: "bg-purple-aurora/10 text-purple-aurora border-purple-aurora/20",
  productivity: "bg-gold-soft/10 text-gold-soft border-gold-soft/20",
};

const priorityDots = {
  high: "bg-red-400",
  medium: "bg-gold-soft",
  low: "bg-slate-500",
};

export default function TaskCard({ tasks, setTasks }) {
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);

  const filtered = tasks.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || t.category === filter;
    return matchSearch && matchFilter;
  });

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    const task = {
      id: Date.now(),
      title: newTask,
      category: "productivity",
      completed: false,
      priority: "medium",
      date: new Date().toISOString().split("T")[0],
    };
    setTasks([task, ...tasks]);
    setNewTask("");
    setShowAdd(false);
  };

  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card p-6 lg:p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Daily Tasks</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">
            {completed}/{total}
          </span>
          <div className="w-16 h-1.5 rounded-full bg-dark-600 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-glow to-cyan-neon"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-dark-600/50 border border-slate-700/30 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-emerald-glow/30 transition-colors"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-dark-600/50 border border-slate-700/30 text-sm text-slate-300 focus:outline-none focus:border-emerald-glow/30"
        >
          <option value="all">All</option>
          <option value="quran">Quran</option>
          <option value="ibadah">Ibadah</option>
          <option value="study">Study</option>
          <option value="productivity">Productivity</option>
        </select>
      </div>

      <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1 custom-scroll">
        <AnimatePresence>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 text-slate-500"
            >
              <p className="text-sm">No tasks found</p>
            </motion.div>
          ) : (
            filtered.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                layout
                className="flex items-center gap-3 p-3 rounded-xl bg-dark-600/30 border border-slate-700/20 hover:border-emerald-glow/10 transition-all duration-200 group"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
                    task.completed
                      ? "bg-emerald-glow border-emerald-glow"
                      : "border-slate-600 hover:border-emerald-glow/50"
                  }`}
                >
                  {task.completed && (
                    <svg className="w-3 h-3 text-dark-900" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
                <span
                  className={`flex-1 text-sm transition-all duration-200 ${
                    task.completed ? "line-through text-slate-600" : "text-slate-300"
                  }`}
                >
                  {task.title}
                </span>
                <span className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium border ${categoryColors[task.category] || categoryColors.productivity}`}>
                  {task.category}
                </span>
                <span className={`w-1.5 h-1.5 rounded-full ${priorityDots[task.priority]}`} />
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200"
                >
                  <HiOutlineTrash size={14} />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {showAdd ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex gap-2"
        >
          <input
            type="text"
            placeholder="Add new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="flex-1 px-4 py-2 rounded-xl bg-dark-600/50 border border-slate-700/30 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:border-emerald-glow/30"
            autoFocus
          />
          <button
            onClick={addTask}
            className="px-4 py-2 rounded-xl bg-emerald-glow/10 border border-emerald-glow/20 text-emerald-glow text-sm hover:bg-emerald-glow/20 transition-all"
          >
            Add
          </button>
          <button
            onClick={() => setShowAdd(false)}
            className="px-3 py-2 rounded-xl bg-dark-600/50 border border-slate-700/30 text-slate-400 text-sm hover:text-slate-300"
          >
            Cancel
          </button>
        </motion.div>
      ) : (
        <motion.button
          whileHover={{ scale: 1.01 }}
          onClick={() => setShowAdd(true)}
          className="mt-4 w-full py-2.5 rounded-xl border border-dashed border-slate-700/40 text-slate-500 text-sm hover:border-emerald-glow/20 hover:text-emerald-glow/60 transition-all duration-300"
        >
          + Add New Task
        </motion.button>
      )}
    </motion.div>
  );
}
