import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
const ar = {
  products: "المنتجات",
  wholesale: "الجملة",
  about: "من نحن",
  contact: "تواصل",
  order: "اطلب على واتساب",
  quote: "اطلب عرض سعر",
  seeProducts: "شوف المنتجات",
  details: "التفاصيل",
  razors: "أمواس",
  neck: "حماية الرقبة",
  all: "الكل",
  hero: "عدّة الكرسي، بدون تنازل.",
  heroSub:
    "موس حلاقة وشريط رقبة بمستوى الصالونات، بالعلبة وبالكرتونة للمحلات والموزعين في ليبيا والوطن العربي.",
  strip1: "علبة 10 أو كرتونة 100",
  strip2: "أسعار الجملة عند الطلب",
  strip3: "الطلب مباشرة على واتساب",
  productHeading: "اللي يحتاجه كل كرسي",
  packaging: "نفس العلبة اللي توصلك",
  packagingSub: "هذه صور العبوات الحقيقية.",
  story: "مصنوعة لشغل كل يوم",
  story1: "الموس الجديد لكل زبون جزء من العناية بالتفاصيل التي يلاحظها الزبون ويثق بها.",
  story2: "وشريط الرقبة النظيف يساعد على إبعاد الشعر والغطاء عن الرقبة، لتجربة مريحة على الكرسي.",
  wholesaleHeading: "عندك صالون ولا توزّع؟",
  step1: "ابعتلنا القائمة على واتساب",
  step2: "نأكدلك الكمية والسعر",
  step3: "نتفق على التوصيل أو الاستلام",
  restock: "جاهز تعبّي رفّك؟",
  looking: "تبي منتج مش موجود هنا؟ اسألنا على واتساب.",
  pack: "العبوة",
  use: "الاستخدام",
  printed: "المكتوب على العلبة",
  quantity: "الكمية (علب)",
  askPrice: "اسأل على السعر في واتساب",
  bulk: "طلبية كبيرة؟",
  related: "منتجات أخرى",
  who: "لمن نجهّز الطلبات",
  barbershop: "محل حلاقة",
  salon: "صالون",
  distributor: "موزع أو متجر",
  formTitle: "جهّز طلبك",
  name: "الاسم",
  company: "اسم المحل أو الشركة",
  city: "المدينة",
  customerType: "نوع النشاط",
  notes: "ملاحظات",
  send: "ابعت الطلب على واتساب",
  privacy: "لا نخزّن بياناتك في الموقع.",
  required: "هذا الحقل مطلوب",
  chooseProduct: "اختار منتجاً واحداً على الأقل",
  reply: "نرد على الرسائل في أقرب وقت.",
  footer: "لوازم حلاقة للمحلات والموزعين في ليبيا والوطن العربي.",
  home: "الرئيسية",
  notFound: "الصفحة مش موجودة",
  backHome: "ارجع للرئيسية",
  menu: "افتح القائمة",
  close: "سكر القائمة",
  generic: "السلام عليكم، نبي عرض سعر لمنتجات DIE DIE.",
  image: "صورة المنتج",
  selectImage: "عرض الصورة",
  category: "التصنيف",
};
const en: Record<keyof typeof ar, string> = {
  products: "Products",
  wholesale: "Wholesale",
  about: "About",
  contact: "Contact",
  order: "Order on WhatsApp",
  quote: "Request a quote",
  seeProducts: "See the products",
  details: "Details",
  razors: "Razors",
  neck: "Neck protection",
  all: "All",
  hero: "Gear for the barber’s chair. No shortcuts.",
  heroSub:
    "Straight razors and neck tape made for working shops, by the box or by the carton for barbershops and distributors across Libya and the Arab world.",
  strip1: "Box of 10 or carton of 100",
  strip2: "Wholesale prices on request",
  strip3: "Order straight on WhatsApp",
  productHeading: "What every chair goes through",
  packaging: "The same box that reaches your shop",
  packagingSub: "These are the actual packs.",
  story: "Made for the everyday cut",
  story1:
    "A fresh razor for each client is part of the care and attention people notice and trust.",
  story2:
    "A clean neck strip helps keep hair and the cape off the neck, making time in the chair more comfortable.",
  wholesaleHeading: "Running a shop or distributing?",
  step1: "Send us your list on WhatsApp",
  step2: "We confirm quantities and price",
  step3: "We arrange delivery or pickup",
  restock: "Ready to restock?",
  looking: "Looking for something that isn't listed? Ask us on WhatsApp.",
  pack: "Pack",
  use: "Use",
  printed: "Printed on the box",
  quantity: "Quantity (boxes)",
  askPrice: "Ask for price on WhatsApp",
  bulk: "Ordering in bulk?",
  related: "Related products",
  who: "Who we work with",
  barbershop: "Barbershop",
  salon: "Salon",
  distributor: "Distributor or shop",
  formTitle: "Build your request",
  name: "Name",
  company: "Shop or company name",
  city: "City",
  customerType: "Customer type",
  notes: "Notes",
  send: "Send request on WhatsApp",
  privacy: "No data is stored on this site.",
  required: "This field is required",
  chooseProduct: "Choose at least one product",
  reply: "We reply to messages as soon as we can.",
  footer: "Barber supplies for shops and distributors across Libya and the Arab world.",
  home: "Home",
  notFound: "Page not found",
  backHome: "Back home",
  menu: "Open menu",
  close: "Close menu",
  generic: "Hi, I'd like a quote for DIE DIE products.",
  image: "Product image",
  selectImage: "View image",
  category: "Category",
};
type Lang = "ar" | "en";
type Key = keyof typeof ar;
const Context = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: "rtl" | "ltr";
  t: (k: Key) => string;
}>({ lang: "ar", setLang: () => {}, dir: "rtl", t: (k) => ar[k] });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLanguage] = useState<Lang>("ar");
  useEffect(() => {
    const saved = localStorage.getItem("diedie-lang");
    if (saved === "ar" || saved === "en") setLanguage(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const setLang = (l: Lang) => {
    setLanguage(l);
    localStorage.setItem("diedie-lang", l);
  };
  return (
    <Context.Provider
      value={{
        lang,
        setLang,
        dir: lang === "ar" ? "rtl" : "ltr",
        t: (k) => (lang === "ar" ? ar : en)[k],
      }}
    >
      {children}
    </Context.Provider>
  );
}
export const useLanguage = () => useContext(Context);
