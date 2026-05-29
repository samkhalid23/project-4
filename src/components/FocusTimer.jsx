import { motion } from "framer-motion";
import { HiOutlineClock, HiOutlinePlay, HiOutlinePause, HiOutlineRefresh } from "react-icons/hi";
import { useState, useEffect, useRef } from "react";

const FOCUS_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

export default function FocusTimer() {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("focus");
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            if (mode === "focus") {
              setMode("break");
              setTimeLeft(BREAK_TIME);
              setSessions((s) => s + 1);
            } else {
              setMode("focus");
              setTimeLeft(FOCUS_TIME);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, mode]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setMode("focus");
    setTimeLeft(FOCUS_TIME);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalTime = mode === "focus" ? FOCUS_TIME : BREAK_TIME;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card p-6 lg:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <HiOutlineClock className="text-cyan-neon" size={20} />
        <h2 className="text-xl font-semibold text-white">Focus Timer</h2>
        <span className="ml-auto text-xs text-slate-500">
          {sessions} session{sessions !== 1 ? "s" : ""} today
        </span>
      </div>

      <div className="flex flex-col items-center py-4">
        <div className="relative w-40 h-40 mb-4">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
            <circle
              cx="80" cy="80" r="70"
              fill="none"
              stroke="rgba(30,41,59,0.6)"
              strokeWidth="6"
            />
            <motion.circle
              cx="80" cy="80" r="70"
              fill="none"
              stroke={mode === "focus" ? "#34d399" : "#22d3ee"}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 70}`}
              strokeDashoffset={`${2 * Math.PI * 70 * (1 - progress / 100)}`}
              initial={false}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-white tabular-nums tracking-tight">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
            <span className="text-xs text-slate-500 mt-1 uppercase tracking-wider">
              {mode}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTimer}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-r from-emerald-glow/20 to-cyan-neon/20 border border-emerald-glow/30 text-emerald-glow hover:from-emerald-glow/30 hover:to-cyan-neon/30 transition-all"
          >
            {isRunning ? <HiOutlinePause size={20} /> : <HiOutlinePlay size={20} />}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetTimer}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-dark-600/50 border border-slate-700/30 text-slate-500 hover:text-slate-300 hover:border-slate-600/50 transition-all"
          >
            <HiOutlineRefresh size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
