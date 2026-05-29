import { motion } from "framer-motion";
import { HiOutlineSparkles } from "react-icons/hi";
import { quotes } from "../data/mockData";

export default function HeroSection() {
  const today = new Date();
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const greeting = (() => {
    const h = today.getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  })();

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="glass-card p-8 lg:p-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-emerald-glow/80 text-sm">
            <HiOutlineSparkles size={16} />
            <span>Islamic Productivity Workspace</span>
          </div>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white">
            {greeting}
            <span className="block glow-text text-3xl lg:text-4xl xl:text-5xl mt-1">
              Alhamdulillah
            </span>
          </h1>
          <p className="text-slate-400 text-base lg:text-lg">
            {dayName}, {dateStr}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="relative max-w-md"
        >
          <div className="glass-panel p-5 rounded-2xl border-emerald-glow/10">
            <p className="font-arabic text-xl lg:text-2xl text-emerald-glow/80 text-right mb-3 leading-relaxed">
              {randomQuote.arabic}
            </p>
            <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
              &ldquo;{randomQuote.text}&rdquo;
            </p>
            <p className="text-slate-500 text-xs mt-2">{randomQuote.source}</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
