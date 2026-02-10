"use client";
import { motion } from "framer-motion";

export default function LoveButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      className="mt-6 flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 border border-white/40 transition-all mx-auto"
    >
      <span className="text-xl">❤️</span>
      <span className="font-semibold text-white">Send Love</span>
    </motion.button>
  );
}