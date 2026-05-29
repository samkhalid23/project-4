import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineInformationCircle,
  HiOutlineExclamationCircle,
  HiOutlineBadgeCheck,
} from "react-icons/hi";
import { useState } from "react";
import { initialActivities } from "../data/mockData";

const typeIcons = {
  success: HiOutlineCheckCircle,
  info: HiOutlineInformationCircle,
  warning: HiOutlineExclamationCircle,
  achievement: HiOutlineBadgeCheck,
};

const typeColors = {
  success: "text-emerald-glow",
  info: "text-cyan-neon",
  warning: "text-gold-soft",
  achievement: "text-purple-aurora",
};

const typeBgs = {
  success: "bg-emerald-glow/10 border-emerald-glow/15",
  info: "bg-cyan-neon/10 border-cyan-neon/15",
  warning: "bg-gold-soft/10 border-gold-soft/15",
  achievement: "bg-purple-aurora/10 border-purple-aurora/15",
};

export default function ActivityPanel() {
  const [activities] = useState(initialActivities);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="glass-card p-6 lg:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <HiOutlineClock className="text-slate-400" size={20} />
        <h2 className="text-xl font-semibold text-white">Activity</h2>
      </div>

      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
        <AnimatePresence>
          {activities.map((act) => {
            const Icon = typeIcons[act.type] || HiOutlineInformationCircle;
            return (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex items-start gap-3 p-3 rounded-xl border ${typeBgs[act.type] || typeBgs.info}`}
              >
                <Icon
                  className={`mt-0.5 ${typeColors[act.type] || typeColors.info}`}
                  size={16}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-300 leading-snug">{act.text}</p>
                  <p className="text-[10px] text-slate-600 mt-1">{act.time}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
