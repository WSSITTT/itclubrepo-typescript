"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function GlassCard({ children, shakeToken }: { children: ReactNode; shakeToken?: number }) {
  return (
    <motion.div
      key={shakeToken}
      animate={{ x: [0, -5, 5, -5, 5, 0] }}
      transition={{ duration: 0.4 }}
      className="glass-panel p-8 max-w-md w-full mx-4 relative z-10"
    >
      {children}
    </motion.div>
  );
}