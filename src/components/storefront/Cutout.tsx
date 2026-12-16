import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { imagePath } from "@/data/products";
export function Cutout({
  image,
  alt,
  className = "",
  priority = false,
  index = 0,
}: {
  image: string;
  alt: string;
  className?: string;
  priority?: boolean;
  index?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const rx = useSpring(y, { stiffness: 150, damping: 20 }),
    ry = useSpring(x, { stiffness: 150, damping: 20 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const parallax = useTransform(scrollYProgress, [0, 1], [12, -12]);
  const [fine, setFine] = useState(false);
  const [active, setActive] = useState(false);
  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);
  return (
    <motion.div
      ref={ref}
      className={`cutout ${className}`}
      style={{
        rotateX: reduced ? 0 : rx,
        rotateY: reduced ? 0 : ry,
        y: reduced || fine ? 0 : parallax,
        willChange: active ? "transform" : "auto",
      }}
      initial={reduced ? false : { opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", delay: 0.25 + index * 0.12 }}
      onPointerMove={(e) => {
        if (!fine || reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * 16);
        y.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
        setActive(true);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
        setActive(false);
      }}
    >
      <span className="contact-shadow" aria-hidden="true" />
      <img
        src={imagePath(image)}
        srcSet={`/images/products/${image}-sm.webp 640w, /images/products/${image}.webp 1200w`}
        sizes="(max-width: 700px) 80vw, 40vw"
        width="1054"
        height="700"
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </motion.div>
  );
}
