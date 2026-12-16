import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/i18n";

// One normalized path is shared by the clip and every outline.
const bladePath =
  "M .04 .01 H .96 Q .97 .01 .97 .02 V .04 H .99 V .39 A .055 .11 0 0 0 .99 .61 V .96 H .97 V .98 Q .97 .99 .96 .99 H .04 Q .03 .99 .03 .98 V .96 H .01 V .61 A .055 .11 0 0 0 .01 .39 V .04 H .03 V .02 Q .03 .01 .04 .01 Z";

export function BladeOutline({ draw = false }: { draw?: boolean }) {
  return (
    <svg className="blade-outline" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        d={bladePath}
        initial={draw ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
    </svg>
  );
}

export function BladeStage({
  children,
  scene = "cream-surface",
  hero = false,
}: {
  children: ReactNode;
  scene?: string;
  hero?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const { dir } = useLanguage();
  const [glint, setGlint] = useState(0);
  const last = useRef(0);
  useEffect(() => {
    if (hero && !reduced) {
      const timer = setTimeout(() => setGlint(1), 1200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [hero, reduced]);
  return (
    <motion.div
      className={`blade-stage ${hero ? "hero-stage" : ""}`}
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      onHoverStart={() => {
        if (hero && !reduced && Date.now() - last.current > 1800) {
          last.current = Date.now();
          setGlint((value) => value + 1);
        }
      }}
    >
      <svg className="blade-defs" aria-hidden="true">
        <defs>
          <clipPath id={id} clipPathUnits="objectBoundingBox">
            <path d={bladePath} />
          </clipPath>
        </defs>
      </svg>
      {hero ? (
        <>
          <BladeOutline draw={!reduced} />
          {children}
          <div className="hero-glint-mask" style={{ clipPath: `url(#${id})` }}>
            {!reduced && glint > 0 && (
              <motion.div
                key={glint}
                className="glint"
                initial={{ left: dir === "rtl" ? "110%" : "-30%", opacity: 0 }}
                animate={{ left: dir === "rtl" ? "-30%" : "110%", opacity: [0, 1, 0] }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
            )}
          </div>
        </>
      ) : (
        <>
          <div className="blade-clip" style={{ clipPath: `url(#${id})` }}>
            <img
              className="stage-bg"
              src={`/images/scenes/${scene}.webp`}
              srcSet={`/images/scenes/${scene}-sm.webp 900w, /images/scenes/${scene}.webp 1280w`}
              sizes="(max-width: 700px) 100vw, 60vw"
              width="1280"
              height="720"
              alt=""
              loading="lazy"
            />
            {children}
          </div>
          <BladeOutline />
        </>
      )}
    </motion.div>
  );
}
