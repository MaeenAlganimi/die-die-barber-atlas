import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ProductCard, WhatsApp } from "@/components/storefront/shared";
import { products } from "@/data/products";
import { useLanguage } from "@/i18n";
import { pageHead } from "@/config/site";
export const Route = createFileRoute("/products/")({
  head: () => pageHead("المنتجات | DIE DIE", "موس حلاقة وشريط رقبة من DIE DIE.", "/products"),
  component: Catalog,
});
function Catalog() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "razors" | "neck">("all");
  return (
    <main>
      <section className="page-heading">
        <div className="heading-wordmark" aria-hidden="true">
          DIE DIE
        </div>
        <div className="wrap">
          <h1>{t("products")}</h1>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <div className="filters">
            {(["all", "razors", "neck"] as const).map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {t(f)}
              </button>
            ))}
          </div>
          <motion.div layout className="catalog-grid">
            <AnimatePresence mode="popLayout">
              {products
                .filter((p) => filter === "all" || p.category === filter)
                .map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
            </AnimatePresence>
          </motion.div>
          <div className="catalog-note">
            <p>{t("looking")}</p>
            <WhatsApp>{t("order")}</WhatsApp>
          </div>
        </div>
      </section>
    </main>
  );
}
