import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import HeroSection from "./components/HeroSection";
import TaskCard from "./components/TaskCard";
import HafalanCard from "./components/HafalanCard";
import FocusTimer from "./components/FocusTimer";
import ProgressCard from "./components/ProgressCard";
import StatisticsCard from "./components/StatisticsCard";
import ActivityPanel from "./components/ActivityPanel";
import Footer from "./components/Footer";
import { initialTasks, initialHafalan } from "./data/mockData";

function Particles() {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${6 + Math.random() * 6}s`,
      size: `${1 + Math.random() * 2}px`,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

function LoadingScreen() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-dark-900"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-glow/30 to-cyan-neon/30 border border-emerald-glow/30 flex items-center justify-center">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="font-arabic text-3xl text-emerald-glow"
              >
                ن
              </motion.span>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg font-semibold text-white"
            >
              NOOR<span className="text-emerald-glow">.</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xs text-slate-500"
            >
              Loading your workspace...
            </motion.p>
            <div className="progress-bar w-32 mt-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, ease: "easeInOut" }}
                className="progress-fill"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AuroraBackground() {
  return (
    <div className="aurora-bg">
      <div className="aurora-orb" />
      <div className="aurora-orb" />
      <div className="aurora-orb" />
      <div className="aurora-orb" />
      <div className="grid-pattern" />
      <div className="noise-overlay" />
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("noor_tasks");
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });
  const [hafalan, setHafalan] = useState(() => {
    try {
      const saved = localStorage.getItem("noor_hafalan");
      return saved ? JSON.parse(saved) : initialHafalan;
    } catch {
      return initialHafalan;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("noor_tasks", JSON.stringify(tasks));
    } catch { /* ok */ }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem("noor_hafalan", JSON.stringify(hafalan));
    } catch { /* ok */ }
  }, [hafalan]);

  return (
    <>
      <LoadingScreen />
      <AuroraBackground />
      <Particles />
      <div className="relative z-10 min-h-screen">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 max-w-[1450px] mx-auto px-8 lg:px-16 xl:px-20 py-8 lg:pl-28">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <HeroSection />

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <TaskCard tasks={tasks} setTasks={setTasks} />
                    <HafalanCard hafalan={hafalan} setHafalan={setHafalan} />
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <StatisticsCard tasks={tasks} hafalan={hafalan} />
                    <ProgressCard tasks={tasks} hafalan={hafalan} />
                  </div>
                </div>
                <div className="space-y-6">
                  <FocusTimer />
                  <ActivityPanel />
                </div>
              </div>
            </motion.div>
          </main>
        </div>
        <Footer />
      </div>
    </>
  );
}
