import { motion } from "motion/react";
import { useLanguage } from "@/i18n";
export function Steps() {
  const { t } = useLanguage();
  return (
    <div className="steps">
      <motion.div
        className="steps-line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
      {(["step1", "step2", "step3"] as const).map((s, i) => (
        <motion.div
          key={s}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <span>{i + 1}</span>
          <p>{t(s)}</p>
        </motion.div>
      ))}
    </div>
  );
}
