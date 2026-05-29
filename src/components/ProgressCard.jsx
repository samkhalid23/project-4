import { motion } from "framer-motion";
import { HiOutlineChartBar } from "react-icons/hi";
import { weeklyData } from "../data/mockData";

export default function ProgressCard({ tasks, hafalan }) {
  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const taskProgress = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const hafalanProgress = hafalan.length
    ? Math.round(hafalan.reduce((s, h) => s + h.progress, 0) / hafalan.length)
    : 0;

  const maxVal = Math.max(...weeklyData.map((d) => Math.max(d.tasks, d.hafalan)), 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="glass-card p-6 lg:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <HiOutlineChartBar className="text-purple-aurora" size={20} />
        <h2 className="text-xl font-semibold text-white">Weekly Progress</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-3 rounded-xl bg-dark-600/30 border border-slate-700/20">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Tasks</p>
          <p className="text-2xl font-bold text-emerald-glow">{completedTasks}</p>
          <p className="text-[10px] text-slate-600">of {totalTasks}</p>
        </div>
        <div className="p-3 rounded-xl bg-dark-600/30 border border-slate-700/20">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Hafalan</p>
          <p className="text-2xl font-bold text-cyan-neon">{hafalanProgress}%</p>
          <p className="text-[10px] text-slate-600">overall progress</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
          <span>Daily consistency</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5" style={{ height: "100px" }}>
          {weeklyData.map((d, i) => (
            <div key={d.day} className="flex flex-col items-end justify-end gap-0.5 h-full">
              <div className="flex gap-0.5 w-full items-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.tasks / maxVal) * 60}px` }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="flex-1 rounded-t-sm bg-emerald-glow/50"
                />
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.hafalan / maxVal) * 60}px` }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.05 }}
                  className="flex-1 rounded-t-sm bg-cyan-neon/50"
                />
              </div>
              <span className="text-[9px] text-slate-600 mt-1 text-center w-full">
                {d.day.slice(0, 2)}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 text-[10px] text-slate-600">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-sm bg-emerald-glow/50" /> Tasks
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-sm bg-cyan-neon/50" /> Hafalan
          </span>
        </div>
      </div>
    </motion.div>
  );
}
