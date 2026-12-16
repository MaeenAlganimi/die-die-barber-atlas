import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { imagePath, type Product } from "@/data/products";
import { useLanguage } from "@/i18n";
import { DirArrow } from "./DirArrow";
export function ProductCard({
  product,
  featured = false,
}: {
  product: Product;
  featured?: boolean;
}) {
  const { lang, t } = useLanguage();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`product-card ${featured ? "featured" : ""}`}
    >
      <Link to="/products/$slug" params={{ slug: product.slug }}>
        <div className="product-visual">
          <img
            src={imagePath(product.images[0]!)}
            srcSet={`/images/products/${product.images[0]}-sm.webp 640w, ${imagePath(product.images[0]!)} 1200w`}
            sizes="(max-width: 700px) 90vw, 40vw"
            width="800"
            height="700"
            loading="lazy"
            alt={product[lang]}
          />
        </div>
        <div className="product-copy">
          <span className="category">{t(product.category)}</span>
          <h3>{product[lang]}</h3>
          <span className="latin" dir="ltr">
            {product.en}
          </span>
          <p>{product.short[lang]}</p>
          <span className="detail-link">
            {t("details")} <DirArrow />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
