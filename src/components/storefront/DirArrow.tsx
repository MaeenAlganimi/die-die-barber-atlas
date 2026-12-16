import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n";
export function DirArrow() {
  const { dir } = useLanguage();
  return dir === "rtl" ? <ArrowLeft size={19} /> : <ArrowRight size={19} />;
}
