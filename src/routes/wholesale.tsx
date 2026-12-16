import { createFileRoute } from "@tanstack/react-router";
import { Scissors, Store, Truck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BladeStage, Cutout, SectionTitle, Steps } from "@/components/storefront/shared";
import { products } from "@/data/products";
import { useLanguage } from "@/i18n";
import { pageHead, waLink } from "@/config/site";
const schema = z
  .object({
    name: z.string().trim().min(1),
    company: z.string().trim().min(1),
    city: z.string().trim().min(1),
    type: z.string().min(1),
    selected: z.array(z.string()).min(1),
    quantities: z.record(z.string(), z.string().optional()),
    notes: z.string(),
  })
  .refine((data) => data.selected.every((slug) => /^[1-9]\d*$/.test(data.quantities[slug] ?? "")), {
    path: ["quantities"],
  });
type FormData = z.infer<typeof schema>;
export const Route = createFileRoute("/wholesale")({
  head: () => pageHead("الجملة | DIE DIE", "اطلب عرض سعر للصالون أو التوزيع.", "/wholesale"),
  component: Wholesale,
});
function Wholesale() {
  const { t, lang } = useLanguage();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      company: "",
      city: "",
      type: "",
      selected: [],
      quantities: {},
      notes: "",
    },
  });
  const selected = watch("selected");
  const submit = (data: FormData) => {
    const lines = [
      `${t("name")}: ${data.name}`,
      `${t("company")}: ${data.company}`,
      `${t("city")}: ${data.city}`,
      `${t("customerType")}: ${data.type}`,
      t("products") + ":",
      ...data.selected.map((slug) => {
        const p = products.find((x) => x.slug === slug)!;
        return `- ${p[lang]}: ${data.quantities[slug] || "1"} ${lang === "ar" ? "علب" : "boxes"}`;
      }),
      ...(data.notes ? [`${t("notes")}: ${data.notes}`] : []),
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };
  return (
    <main>
      <section className="wholesale-hero">
        <div className="wrap wholesale-hero-grid">
          <div>
            <h1>{t("wholesaleHeading")}</h1>
            <p>{t("heroSub")}</p>
          </div>
          <BladeStage scene="hero-surface">
            <Cutout image="box-100" alt={products[0]![lang]} className="wholesale-box" />
            <Cutout image="tape" alt={products[2]![lang]} className="wholesale-tape" index={1} />
          </BladeStage>
        </div>
      </section>
      <section className="section cream">
        <div className="wrap">
          <SectionTitle>{t("who")}</SectionTitle>
          <div className="audience">
            <div>
              <span className="audience-icon">
                <Scissors />
              </span>
              <h3>{t("barbershop")}</h3>
              <p>
                {lang === "ar"
                  ? "لوازم للكرسي وشغل كل يوم."
                  : "Supplies for the chair and everyday work."}
              </p>
            </div>
            <div>
              <span className="audience-icon">
                <Store />
              </span>
              <h3>{t("salon")}</h3>
              <p>
                {lang === "ar"
                  ? "موس وشريط رقبة لاحتياجات الصالون."
                  : "Razors and neck tape for salon needs."}
              </p>
            </div>
            <div>
              <span className="audience-icon">
                <Truck />
              </span>
              <h3>{t("distributor")}</h3>
              <p>
                {lang === "ar"
                  ? "عبوات وكرتونات للمحلات والتوزيع."
                  : "Boxes and cartons for shops and distribution."}
              </p>
            </div>
          </div>
          <SectionTitle>{lang === "ar" ? "كيف تطلب" : "How ordering works"}</SectionTitle>
          <Steps />
        </div>
      </section>
      <section className="section paper">
        <div className="wrap form-wrap">
          <SectionTitle>{t("formTitle")}</SectionTitle>
          <form onSubmit={handleSubmit(submit)} noValidate>
            <div className="form-grid">
              {(["name", "company", "city"] as const).map((k) => (
                <label key={k}>
                  {t(k)}
                  <input {...register(k)} aria-invalid={!!errors[k]} />
                  {errors[k] && <small>{t("required")}</small>}
                </label>
              ))}
            </div>
            <fieldset>
              <legend>{t("customerType")}</legend>
              <div className="radio-row">
                {(["barbershop", "salon", "distributor"] as const).map((k) => (
                  <label key={k}>
                    <input type="radio" value={t(k)} {...register("type")} />
                    {t(k)}
                  </label>
                ))}
              </div>
              {errors.type && <small>{t("required")}</small>}
            </fieldset>
            <fieldset>
              <legend>{t("products")}</legend>
              {products.map((p) => (
                <div className="form-product" key={p.slug}>
                  <label>
                    <input type="checkbox" value={p.slug} {...register("selected")} />
                    {p[lang]}
                  </label>
                  <input
                    type="number"
                    disabled={!selected.includes(p.slug)}
                    min="1"
                    defaultValue="1"
                    aria-label={`${t("quantity")} ${p[lang]}`}
                    {...register(`quantities.${p.slug}`)}
                  />
                </div>
              ))}
              {errors.selected && <small>{t("chooseProduct")}</small>}
              {errors.quantities && (
                <small>
                  {lang === "ar" ? "أدخل كمية صحيحة أكبر من صفر" : "Enter a quantity of at least 1"}
                </small>
              )}
            </fieldset>
            <label>
              {t("notes")}
              <textarea rows={4} {...register("notes")} />
            </label>
            <button className="button primary" type="submit">
              {t("send")}
            </button>
            <p className="privacy">{t("privacy")}</p>
          </form>
        </div>
      </section>
    </main>
  );
}
