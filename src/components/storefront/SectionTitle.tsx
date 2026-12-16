import { motion } from "motion/react";
import type { ReactNode } from "react";
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
    </div>
  );
}
