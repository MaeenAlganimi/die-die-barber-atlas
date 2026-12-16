export type Product = {
  slug: string;
  category: "razors" | "neck";
  ar: string;
  en: string;
  short: { ar: string; en: string };
  description: { ar: string; en: string };
  pack: { ar: string; en: string };
  use: { ar: string; en: string };
  printed: { ar: string; en: string };
  images: string[];
};
export const products: Product[] = [
  {
    slug: "razor-barber-100",
    category: "razors",
    ar: "موس حلاقة Razor Barber — كرتونة 100 قطعة",
    en: "Razor Barber — 100-piece box",
    short: { ar: "للصالونات المزدحمة والموزعين.", en: "For busy shops and distributors." },
    description: {
      ar: "موس حلاقة أبيض بحاجز مشط، في كرتونة من 100 قطعة. اختيار عملي للصالونات المزدحمة والموزعين، مع موس جديد لكل زبون.",
      en: "A white straight razor with a comb guard, in a 100-piece box. A practical choice for busy shops and distributors, with a fresh razor for each client.",
    },
    pack: { ar: "100 قطعة", en: "100 pieces" },
    use: { ar: "للصالونات المزدحمة والموزعين", en: "Busy shops and distributors" },
    printed: {
      ar: "Smooth & Comfort، حاد ومتين وناعم ودقيق، لجميع أنواع البشرة",
      en: "Smooth & Comfort; sharp, durable, smooth and precise; for all skin types",
    },
    images: ["box-100", "razor", "campaign/razor-square", "campaign/razor-portrait"],
  },
  {
    slug: "razor-barber-10",
    category: "razors",
    ar: "موس حلاقة Razor Barber — علبة 10 قطع",
    en: "Razor Barber — 10-piece box",
    short: {
      ar: "للتجربة، للكرسي الواحد أو لرف البيع.",
      en: "For trying out, single chairs or retail shelves.",
    },
    description: {
      ar: "موس حلاقة أبيض بحاجز مشط في علبة من 10 قطع. مناسب للتجربة أو للكرسي الواحد ورفوف البيع، مع موس جديد لكل زبون.",
      en: "A white straight razor with a comb guard in a 10-piece box. Suited to trying it out, single chairs and retail shelves, with a fresh razor for each client.",
    },
    pack: { ar: "10 قطع", en: "10 pieces" },
    use: {
      ar: "للتجربة والكرسي الواحد ورفوف البيع",
      en: "Trying out, single chairs and retail shelves",
    },
    printed: {
      ar: "Smooth & Comfort، حاد ومتين وناعم ودقيق، لجميع أنواع البشرة",
      en: "Smooth & Comfort; sharp, durable, smooth and precise; for all skin types",
    },
    images: ["box-10", "razor", "campaign/razor-portrait"],
  },
  {
    slug: "neck-protection-tape",
    category: "neck",
    ar: "شريط رقبة الحلاق",
    en: "Neck protection paper tape roll",
    short: {
      ar: "حاجز نظيف ومريح حول الرقبة.",
      en: "A clean, comfortable barrier around the neck.",
    },
    description: {
      ar: "شريط ورقي للرقبة يساعد على إبعاد الشعر وغطاء الحلاقة عن الرقبة. للاستعمال مرة واحدة، قابل للتمدد وناعم. اسألنا عن مقاس اللفة الحالي وكمية الكرتونة.",
      en: "A paper neck strip helps keep hair and the cape off the neck. Disposable, stretchable and soft. Ask us for the current roll size and carton quantity.",
    },
    pack: {
      ar: "اسألنا عن مقاس اللفة وكمية الكرتونة",
      en: "Ask us for the current roll size and carton quantity",
    },
    use: { ar: "حماية الرقبة", en: "Neck protection" },
    printed: {
      ar: "حاجز صحي، للاستعمال مرة واحدة، قابل للتمدد، ناعم",
      en: "Neck protection — hygienic barrier; disposable, stretchable, soft",
    },
    images: ["tape", "campaign/neck-banner"],
  },
];
export const imagePath = (image: string) =>
  image.startsWith("campaign/") ? `/images/${image}.webp` : `/images/products/${image}.webp`;
