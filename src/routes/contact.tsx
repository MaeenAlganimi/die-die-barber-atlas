import { createFileRoute } from "@tanstack/react-router";
import { WhatsApp } from "@/components/storefront/shared";
import { useLanguage } from "@/i18n";
import { pageHead } from "@/config/site";
export const Route = createFileRoute("/contact")({
  head: () => pageHead("تواصل | DIE DIE", "تواصل مع DIE DIE على واتساب.", "/contact"),
  component: Contact,
});
function Contact() {
  const { t, lang } = useLanguage();
  return (
    <main>
      <section className="section cream">
        <div className="wrap contact-grid">
          <div>
            <h1>{lang === "ar" ? "كلّمنا على واتساب" : "Talk to us on WhatsApp"}</h1>
            <p>{t("reply")}</p>
            <WhatsApp>{t("order")}</WhatsApp>
          </div>
          <div className="contact-image">
            <img
              src="/images/campaign/stickers.webp"
              width="1008"
              height="1008"
              alt={lang === "ar" ? "ملصقات شعار داي داي" : "DIE DIE logo stickers"}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
