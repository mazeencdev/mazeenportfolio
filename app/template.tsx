"use client";

import { MotionConfig, motion } from "framer-motion";
import { EASE } from "@/components/Reveal";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: EASE }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
