import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLanguage } from "@/i18n";
import { BladeOutline } from "./BladeStage";

export function SpecBand() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { lang } = useLanguage();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  return (
    <section className="spec-band" ref={ref}>
      <div className="wrap spec-grid">
        <div>
          <h2 lang="ar" dir="rtl">
            حادّ. متين. ناعم. دقيق.
          </h2>
          <p className="latin" lang="en" dir="ltr">
            Sharp. Durable. Smooth. Precise.
          </p>
          <small>{lang === "ar" ? "مكتوبة على كل علبة" : "Printed on every box"}</small>
        </div>
        <div className="spec-visual">
          <BladeOutline />
          <motion.img
            style={{ rotate: reduced ? 0 : rotate }}
            src="/images/products/razor.webp"
            srcSet="/images/products/razor-sm.webp 640w, /images/products/razor.webp 1200w"
            sizes="(max-width: 760px) 90vw, 45vw"
            width="1054"
            height="396"
            alt={lang === "ar" ? "موس حلاقة أبيض" : "White barber razor"}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
