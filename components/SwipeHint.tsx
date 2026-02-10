"use client";
import { motion } from "framer-motion";

export default function SwipeHint({ text }: { text: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ delay: 1 }}
      className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-2"
    >
      <span className="text-sm font-medium tracking-widest uppercase text-white/70">{text}</span>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        ⬇
      </motion.div>
    </motion.div>
  );
}