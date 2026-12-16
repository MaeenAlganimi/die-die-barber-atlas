import { motion } from "motion/react";
import { useLanguage } from "@/i18n";
export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="language" aria-label="Language">
      <button aria-pressed={lang === "ar"} onClick={() => setLang("ar")}>
        {lang === "ar" && <motion.span layoutId="language-indicator" />}
        <b>ع</b>
      </button>
      <button aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        {lang === "en" && <motion.span layoutId="language-indicator" />}
        <b>EN</b>
      </button>
    </div>
  );
}
