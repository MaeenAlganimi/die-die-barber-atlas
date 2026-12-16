import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "@/i18n";
import { waLink } from "@/config/site";
export function WhatsApp({
  children,
  message,
  className = "",
}: {
  children: ReactNode;
  message?: string;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <a
      className={`button primary ${className}`}
      href={waLink(message || t("generic"))}
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={19} />
      {children}
    </a>
  );
}
