import { motion } from "framer-motion";
import { HiOutlineMoon, HiOutlineSun, HiMenu, HiX } from "react-icons/hi";
import { useState } from "react";

export default function Navbar({ darkMode, setDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ height: "82px" }}
      className="sticky top-0 z-50 flex items-center"
    >
      <div className="absolute inset-0 backdrop-blur-xl bg-dark-900/60 border-b border-emerald-glow/5" />
      <div className="relative w-full max-w-[1450px] mx-auto px-8 lg:px-16 xl:px-20 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-glow/20 to-cyan-neon/20 border border-emerald-glow/20 flex items-center justify-center">
            <span className="text-emerald-glow font-arabic text-lg">ن</span>
          </div>
          <span className="text-xl font-semibold tracking-tight">
            <span className="text-white">NOOR</span>
            <span className="text-emerald-glow">.</span>
          </span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {["Dashboard", "Tasks", "Hafalan", "Focus", "Progress"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm text-slate-400 hover:text-emerald-glow transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setDarkMode(!darkMode)}
            className="w-9 h-9 rounded-xl bg-dark-600/50 border border-slate-700/30 flex items-center justify-center text-slate-400 hover:text-emerald-glow hover:border-emerald-glow/20 transition-all duration-300"
          >
            {darkMode ? <HiOutlineSun size={18} /> : <HiOutlineMoon size={18} />}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-glow/10 to-cyan-neon/10 border border-emerald-glow/20 text-emerald-glow text-sm font-medium hover:from-emerald-glow/20 hover:to-cyan-neon/20 transition-all duration-300"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-glow animate-pulse" />
            Focus Mode
          </motion.button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-xl bg-dark-600/50 border border-slate-700/30 flex items-center justify-center text-slate-400"
          >
            {mobileOpen ? <HiX size={18} /> : <HiMenu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 mx-4 mt-2 p-4 rounded-2xl bg-dark-800/90 backdrop-blur-xl border border-slate-700/30 md:hidden"
        >
          {["Dashboard", "Tasks", "Hafalan", "Focus", "Progress"].map((item) => (
            <a
              key={item}
              href="#"
              className="block py-2 text-sm text-slate-400 hover:text-emerald-glow transition-colors"
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
