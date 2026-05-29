import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineBookOpen, HiOutlineChevronDown } from "react-icons/hi";
import { useState } from "react";

export default function HafalanCard({ hafalan, setHafalan }) {
  const [expanded, setExpanded] = useState(null);

  const totalProgress = Math.round(
    hafalan.reduce((sum, h) => sum + h.progress, 0) / hafalan.length
  );

  const updateProgress = (id, newProgress) => {
    setHafalan(
      hafalan.map((h) =>
        h.id === id ? { ...h, progress: Math.min(100, Math.max(0, newProgress)) } : h
      )
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-6 lg:p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <HiOutlineBookOpen className="text-emerald-glow" size={20} />
          <h2 className="text-xl font-semibold text-white">Hafalan Tracker</h2>
        </div>
        <span className="text-sm text-emerald-glow">{totalProgress}%</span>
      </div>

      <div className="progress-bar mb-6">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${totalProgress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="progress-fill"
        />
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
        <AnimatePresence>
          {hafalan.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <p className="text-sm">No hafalan tracked yet</p>
            </div>
          ) : (
            hafalan.map((h) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                layout
                className="rounded-xl bg-dark-600/30 border border-slate-700/20 overflow-hidden"
              >
                <button
                  onClick={() => setExpanded(expanded === h.id ? null : h.id)}
                  className="w-full flex items-center justify-between p-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-glow/10 border border-emerald-glow/10 flex items-center justify-center">
                      <span className="font-arabic text-emerald-glow text-sm">ق</span>
                    </div>
                    <div>
                      <p className="text-sm text-slate-200 font-medium">{h.surah}</p>
                      <p className="text-[10px] text-slate-500">Ayat {h.ayat}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-emerald-glow">{h.progress}%</span>
                    <motion.div
                      animate={{ rotate: expanded === h.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <HiOutlineChevronDown className="text-slate-500" size={14} />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence>
                  {expanded === h.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-3 pb-3 space-y-3">
                        <div className="progress-bar">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${h.progress}%` }}
                            className="progress-fill"
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>Target: {h.target} ayat</span>
                          <span>{Math.round((h.progress / 100) * h.target)}/{h.target}</span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateProgress(h.id, h.progress - 5)}
                            className="flex-1 py-1.5 rounded-lg bg-dark-600/50 border border-slate-700/30 text-xs text-slate-400 hover:text-slate-300 hover:border-slate-600/50 transition-all"
                          >
                            -5%
                          </button>
                          <button
                            onClick={() => updateProgress(h.id, h.progress + 5)}
                            className="flex-1 py-1.5 rounded-lg bg-emerald-glow/10 border border-emerald-glow/20 text-xs text-emerald-glow hover:bg-emerald-glow/20 transition-all"
                          >
                            +5%
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
