import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  BladeStage,
  Cutout,
  ProductCard,
  SectionTitle,
  WhatsApp,
} from "@/components/storefront/shared";
import { products, imagePath } from "@/data/products";
import { useLanguage } from "@/i18n";
import { pageHead } from "@/config/site";
export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) =>
    pageHead(
      `${loaderData?.ar ?? "المنتجات"} | DIE DIE`,
      loaderData?.short.ar ?? "",
      `/products/${loaderData?.slug ?? ""}`,
    ),
  component: Detail,
});
function Detail() {
  const product = Route.useLoaderData();
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const image = product.images[selected]!;
  const message =
    lang === "ar"
      ? `السلام عليكم، نبي سعر ${product.ar} — الكمية: ${quantity} علب.`
      : `Hi, I'd like a price for ${product.en} — quantity: ${quantity} boxes.`;
  return (
    <main>
      <section className="detail-section cream">
        <div className="wrap">
          <div className="breadcrumb">
            <Link to="/">{t("home")}</Link>
            <span>/</span>
            <Link to="/products">{t("products")}</Link>
            <span>/</span>
            <span>{product[lang]}</span>
          </div>
          <div className="detail-grid">
            <div>
              <BladeStage>
                {image.startsWith("campaign/") ? (
                  <img
                    className="stage-campaign"
                    src={imagePath(image)}
                    width="1008"
                    height="1008"
                    alt={product[lang]}
                  />
                ) : (
                  <Cutout key={image} image={image} alt={product[lang]} className="detail-cutout" />
                )}
              </BladeStage>
              <div className="thumbnails">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setSelected(i)}
                    aria-label={`${t("selectImage")} ${i + 1}`}
                    aria-pressed={selected === i}
                  >
                    <img src={imagePath(img)} width="100" height="80" alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
            <div className="detail-info">
              <div className="detail-tags">
                <span className="category">{t(product.category)}</span>
                <span className="pack-chip">{product.pack[lang]}</span>
              </div>
              <h1>
                {product.slug.startsWith("razor")
                  ? lang === "ar"
                    ? "موس حلاقة Razor Barber"
                    : "Razor Barber"
                  : product[lang]}
              </h1>
              <div className="latin product-name" dir="ltr">
                {product.en}
              </div>
              <p>{product.description[lang]}</p>
              <dl>
                {(["pack", "use", "printed"] as const).map((k) => (
                  <div key={k}>
                    <dt>{t(k)}</dt>
                    <dd>{product[k][lang]}</dd>
                  </div>
                ))}
              </dl>
              <label htmlFor="quantity">{t("quantity")}</label>
              <div className="stepper">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label={lang === "ar" ? "تقليل الكمية" : "Decrease quantity"}
                >
                  −
                </button>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                />
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label={lang === "ar" ? "زيادة الكمية" : "Increase quantity"}
                >
                  +
                </button>
              </div>
              <WhatsApp message={message}>{t("askPrice")}</WhatsApp>
              <Link className="bulk-link" to="/wholesale">
                {t("bulk")}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <SectionTitle>{t("related")}</SectionTitle>
          <div className="catalog-grid">
            {products
              .filter((p) => p.slug !== product.slug)
              .map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
