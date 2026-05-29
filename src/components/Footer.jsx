import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="relative border-t border-slate-800/50 mt-24"
    >
      <div className="max-w-[1450px] mx-auto px-8 lg:px-16 xl:px-20 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-glow/20 to-cyan-neon/20 border border-emerald-glow/20 flex items-center justify-center">
              <span className="text-emerald-glow font-arabic text-xs">ن</span>
            </div>
            <span className="text-sm text-slate-500">
              NOOR Workspace &mdash; Islamic Productivity
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-slate-600">
            <span>Made with ❤️ for the Ummah</span>
            <span className="hidden sm:inline">&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
