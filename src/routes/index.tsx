import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SpecBand } from "@/components/storefront/SpecBand";
import {
  BladeStage,
  Cutout,
  FactStrip,
  ProductCard,
  SectionTitle,
  Steps,
  WhatsApp,
  DirArrow,
} from "@/components/storefront/shared";
import { products } from "@/data/products";
import { useLanguage } from "@/i18n";
import { pageHead } from "@/config/site";
export const Route = createFileRoute("/")({
  head: () => {
    const head = pageHead(
      "DIE DIE — لوازم الحلاقة الاحترافية",
      "موس حلاقة وشريط رقبة للمحلات والموزعين في ليبيا والوطن العربي.",
      "/",
    );
    return {
      ...head,
      // Preload the hero backdrop: it is the largest paint on first load.
      links: [
        ...head.links,
        {
          rel: "preload",
          as: "image",
          href: "/images/scenes/hero-surface-sm.webp",
          media: "(max-width: 900px)",
          fetchPriority: "high",
        },
        {
          rel: "preload",
          as: "image",
          href: "/images/scenes/hero-surface.webp",
          media: "(min-width: 901px)",
          fetchPriority: "high",
        },
      ],
    };
  },
  component: Home,
});
function Home() {
  const { t, lang, dir } = useLanguage();
  const campaignRef = useRef<HTMLDivElement>(null);
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {t("hero")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              {t("heroSub")}
            </motion.p>
            <motion.div
              className="actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
            >
              <WhatsApp>{t("quote")}</WhatsApp>
              <Link className="button ghost" to="/products">
                {t("seeProducts")} <DirArrow />
              </Link>
            </motion.div>
            <FactStrip />
          </div>
          <BladeStage hero scene="hero-surface">
            <Cutout image="box-100" alt={products[0]![lang]} className="hero-box" priority />
            <Cutout image="tape" alt={products[2]![lang]} className="hero-tape" index={2} />
            <Cutout
              image="razor"
              alt={lang === "ar" ? "موس حلاقة أبيض بحاجز مشط" : "White razor with comb guard"}
              className="hero-razor"
              priority
              index={1}
            />
          </BladeStage>
        </div>
        <div className="scroll-cue" aria-hidden="true" />
      </section>
      <section className="section cream">
        <div className="wrap">
          <SectionTitle>{t("productHeading")}</SectionTitle>
          <div className="home-products">
            {products.map((p, i) => (
              <ProductCard key={p.slug} product={p} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>
      <SpecBand />
      <section className="section paper">
        <div className="wrap">
          <SectionTitle>{t("packaging")}</SectionTitle>
          <p className="section-intro">{t("packagingSub")}</p>
          <div className="campaign-controls">
            <button
              aria-label={lang === "ar" ? "السابق" : "Previous"}
              onClick={() =>
                campaignRef.current?.scrollBy({
                  left: dir === "rtl" ? 400 : -400,
                  behavior: "smooth",
                })
              }
            >
              {dir === "rtl" ? <ChevronRight /> : <ChevronLeft />}
            </button>
            <button
              aria-label={lang === "ar" ? "التالي" : "Next"}
              onClick={() =>
                campaignRef.current?.scrollBy({
                  left: dir === "rtl" ? -400 : 400,
                  behavior: "smooth",
                })
              }
            >
              {dir === "rtl" ? <ChevronLeft /> : <ChevronRight />}
            </button>
          </div>
          <div className="campaign-strip" ref={campaignRef}>
            {["razor-square", "razor-portrait", "neck-banner"].map((x) => (
              <div key={x}>
                <img
                  src={`/images/campaign/${x}.webp`}
                  alt={lang === "ar" ? "صورة العبوة الأصلية" : "Original packaging artwork"}
                  width="1008"
                  height="1008"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="story" id="story">
        <img
          src="/images/scenes/barber-station.webp"
          srcSet="/images/scenes/barber-station-sm.webp 900w, /images/scenes/barber-station.webp 1280w"
          sizes="(max-width: 700px) 100vw, 50vw"
          width="1280"
          height="720"
          loading="lazy"
          alt={lang === "ar" ? "محطة حلاقة" : "A barber station"}
        />
        <div className="story-copy">
          <SectionTitle>{t("story")}</SectionTitle>
          <p>{t("story1")}</p>
          <p>{t("story2")}</p>
          <img
            src="/brand/logo-full.webp"
            alt="DIE DIE Professional Barber Supplies"
            width="220"
            height="100"
            loading="lazy"
          />
        </div>
      </section>
      <section className="wholesale-band">
        <div className="wrap">
          <SectionTitle>{t("wholesaleHeading")}</SectionTitle>
          <Steps />
          <Link className="button ghost" to="/wholesale">
            {t("wholesale")} <DirArrow />
          </Link>
        </div>
      </section>
      <section className="closing">
        <div className="wrap">
          <h2>{t("restock")}</h2>
          <WhatsApp>{t("quote")}</WhatsApp>
        </div>
      </section>
    </main>
  );
}
