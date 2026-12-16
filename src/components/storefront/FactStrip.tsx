import { MessageCircle, Package, Tag } from "lucide-react";
import { useLanguage } from "@/i18n";
export function FactStrip() {
  const { t } = useLanguage();
  return (
    <div className="fact-strip">
      <span>
        <Package />
        {t("strip1")}
      </span>
      <span>
        <Tag />
        {t("strip2")}
      </span>
      <span>
        <MessageCircle />
        {t("strip3")}
      </span>
    </div>
  );
}
