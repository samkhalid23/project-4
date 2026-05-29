import { motion } from "framer-motion";
import {
  HiOutlineHome,
  HiOutlineClipboardList,
  HiOutlineBookOpen,
  HiOutlineClock,
  HiOutlineChartBar,
  HiOutlineBadgeCheck,
  HiOutlineCog,
} from "react-icons/hi";

const menuItems = [
  { icon: HiOutlineHome, label: "Home", active: true },
  { icon: HiOutlineClipboardList, label: "Tasks" },
  { icon: HiOutlineBookOpen, label: "Hafalan" },
  { icon: HiOutlineClock, label: "Focus" },
  { icon: HiOutlineChartBar, label: "Progress" },
  { icon: HiOutlineBadgeCheck, label: "Achievements" },
  { icon: HiOutlineCog, label: "Settings" },
];

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="hidden lg:flex flex-col fixed left-0 top-[82px] bottom-0 w-[72px] items-center py-6 gap-2 z-40"
    >
      <div className="flex flex-col items-center gap-2 py-4 px-2 rounded-2xl bg-dark-800/40 backdrop-blur-xl border border-slate-700/20">
        {menuItems.map((item) => (
          <motion.button
            key={item.label}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              item.active
                ? "bg-emerald-glow/10 text-emerald-glow border border-emerald-glow/20"
                : "text-slate-500 hover:text-slate-300 hover:bg-dark-600/30 border border-transparent"
            }`}
            title={item.label}
          >
            <item.icon size={18} />
          </motion.button>
        ))}
      </div>
    </motion.aside>
  );
}
