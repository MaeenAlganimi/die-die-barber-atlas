import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/i18n";
import { waLink } from "@/config/site";
import { LanguageToggle } from "./LanguageToggle";
import { WhatsApp } from "./WhatsApp";
const nav = [
  { to: "/products", key: "products" },
  { to: "/wholesale", key: "wholesale" },
  { to: "/#story", key: "about" },
  { to: "/contact", key: "contact" },
] as const;
function Nav({ onClick }: { onClick?: () => void }) {
  const { t } = useLanguage();
  return (
    <>
      {nav.map((n) => (
        <a key={n.key} href={n.to} onClick={onClick}>
          {t(n.key)}
        </a>
      ))}
    </>
  );
}
export function SiteShell({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lightPage = pathname.startsWith("/products/");
  const [scrolled, setScrolled] = useState(false);
  const [showFloating, setShowFloating] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 40);
      setShowFloating(window.scrollY > 600);
    };
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <header
        className={`site-header ${scrolled ? "scrolled" : ""} ${lightPage ? "light-header" : ""}`}
      >
        <div className="header-inner wrap">
          <Link to="/" aria-label="DIE DIE">
            <img
              src={
                scrolled || lightPage ? "/brand/logo-blade.webp" : "/brand/logo-blade-light.webp"
              }
              width="74"
              height="34"
              alt="DIE DIE"
            />
          </Link>
          <nav className="desktop-nav" aria-label={t("menu")}>
            <Nav />
          </nav>
          <div className="header-actions">
            <LanguageToggle />
            <WhatsApp>{t("order")}</WhatsApp>
          </div>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button className="menu-trigger" aria-label={t("menu")}>
                <Menu />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="sheet-overlay" />
              <Dialog.Content className="mobile-sheet">
                <Dialog.Title className="sr-only">{t("menu")}</Dialog.Title>
                <Dialog.Close className="sheet-close" aria-label={t("close")}>
                  <X />
                </Dialog.Close>
                <img src="/brand/logo-blade.webp" width="120" height="55" alt="DIE DIE" />
                <nav>
                  <Nav onClick={() => setOpen(false)} />
                </nav>
                <LanguageToggle />
                <WhatsApp>{t("order")}</WhatsApp>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
      {children}
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Link to="/">
              <img src="/brand/logo-blade-light.webp" width="145" height="67" alt="DIE DIE" />
            </Link>
            <p>{t("footer")}</p>
          </div>
          <nav>
            <Nav />
          </nav>
          <div>
            <WhatsApp>{t("order")}</WhatsApp>
            <LanguageToggle />
          </div>
        </div>
        <div className="wrap copyright">© 2026 DIE DIE</div>
        <div className="footer-wordmark" aria-hidden="true">
          DIE DIE
        </div>
      </footer>
      <AnimatePresence>
        {showFloating && pathname !== "/wholesale" && pathname !== "/contact" && (
          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="floating-wa"
            href={waLink(t("generic"))}
            target="_blank"
            rel="noreferrer"
            aria-label={t("order")}
          >
            <MessageCircle />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
