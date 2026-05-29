import { motion } from "framer-motion";
import {
  HiOutlineClipboardCheck,
  HiOutlineBookOpen,
  HiOutlineClock,
  HiOutlineFire,
  HiOutlineBadgeCheck,
  HiOutlineStar,
} from "react-icons/hi";
import { achievements } from "../data/mockData";

export default function StatisticsCard({ tasks, hafalan }) {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const taskProgress = total ? Math.round((completed / total) * 100) : 0;
  const hafalanProgress = hafalan.length
    ? Math.round(hafalan.reduce((s, h) => s + h.progress, 0) / hafalan.length)
    : 0;
  const totalAyatMemorized = hafalan.reduce(
    (s, h) => s + Math.round((h.progress / 100) * h.totalAyat),
    0
  );
  const unlockedAchievements = achievements.filter((a) => a.unlocked).length;

  const stats = [
    {
      icon: HiOutlineClipboardCheck,
      label: "Tasks Done",
      value: completed,
      total: total,
      color: "emerald",
    },
    {
      icon: HiOutlineBookOpen,
      label: "Ayat Memorized",
      value: totalAyatMemorized,
      suffix: "ayat",
      color: "cyan",
    },
    {
      icon: HiOutlineBadgeCheck,
      label: "Achievements",
      value: unlockedAchievements,
      total: achievements.length,
      color: "gold",
    },
    {
      icon: HiOutlineFire,
      label: "Focus Today",
      value: 0,
      suffix: "min",
      color: "purple",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass-card p-6 lg:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <HiOutlineStar className="text-gold-soft" size={20} />
        <h2 className="text-xl font-semibold text-white">Statistics</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            className="p-4 rounded-xl bg-dark-600/30 border border-slate-700/20 hover:border-slate-700/40 transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <stat.icon
                className={
                  stat.color === "emerald"
                    ? "text-emerald-glow"
                    : stat.color === "cyan"
                    ? "text-cyan-neon"
                    : stat.color === "gold"
                    ? "text-gold-soft"
                    : "text-purple-aurora"
                }
                size={16}
              />
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
            <p className="text-2xl font-bold text-white">
              {stat.value}
              {stat.total !== undefined && (
                <span className="text-sm text-slate-500 font-normal ml-1">
                  / {stat.total}
                </span>
              )}
              {stat.suffix && (
                <span className="text-sm text-slate-500 font-normal ml-1">
                  {stat.suffix}
                </span>
              )}
            </p>
            {stat.total && (
              <div className="progress-bar mt-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${Math.round((stat.value / stat.total) * 100)}%`,
                  }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }}
                  className="progress-fill"
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-4 p-3 rounded-xl bg-dark-600/30 border border-slate-700/20">
        <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-2">
          Achievement Progress
        </h3>
        <div className="progress-bar">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${(unlockedAchievements / achievements.length) * 100}%`,
            }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="progress-fill"
          />
        </div>
        <p className="text-xs text-slate-600 mt-1">
          {unlockedAchievements}/{achievements.length} unlocked
        </p>
      </div>
    </motion.div>
  );
}
