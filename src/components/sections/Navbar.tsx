"use client";

import { useLang, useT } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", ja: "プロフィール", href: "#about" },
  { label: "Stack", ja: "技術", href: "#stack" },
  { label: "Projects", ja: "制作", href: "#projects" },
  { label: "Stream", ja: "配信", href: "#stream" },
  { label: "Writing", ja: "記事", href: "#writing" },
  { label: "Contact", ja: "お問い合わせ", href: "#contact" },
];

export function Navbar() {
  const t = useT();
  const lang = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Handles both the desktop links and the mobile dropdown links. We close
  // the mobile menu first, then scroll on the next frame — doing the
  // native <a> hash-jump and the menu's closing animation at the exact same
  // instant is what was making taps in the mobile dropdown feel like they
  // did nothing.
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", href);
    });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-panel-border bg-void/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-signal-violet/40 bg-panel font-display text-sm font-bold text-signal-cyan transition-colors group-hover:border-signal-cyan/60">
            SK
          </span>
          <span className="font-mono text-[13px] tracking-[0.08em] text-ink-dim transition-colors group-hover:text-ink">
            sithijakalhara<span className="text-signal-violet-light">.</span>com
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="group relative font-mono text-[12px] uppercase tracking-[0.18em] text-ink-dim transition-colors hover:text-ink"
            >
              {t(link.label, link.ja)}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gradient-to-r from-signal-violet-light to-signal-cyan transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
        <a
          href={lang === "ja" ? "/" : "/ja"}
          hrefLang={lang === "ja" ? "en" : "ja"}
          lang={lang === "ja" ? "en" : "ja"}
          className="rounded-full border border-panel-border bg-panel/60 px-4 py-2 font-mono text-[12px] text-ink-dim transition-all hover:border-signal-cyan/50 hover:text-signal-cyan"
        >
          {lang === "ja" ? "English" : "日本語"}
        </a>
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "#contact")}
          className="hidden items-center gap-2 rounded-full border border-panel-border bg-panel/60 px-5 py-2 font-mono text-[12px] uppercase tracking-[0.15em] text-ink transition-all hover:border-signal-cyan/50 hover:text-signal-cyan lg:flex"
        >
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal-crimson" />
          {t("Let's Talk", "相談する")}
        </a>

        <button
          aria-label={t("Toggle menu", "メニュー")}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-panel-border bg-panel/60 text-ink lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-panel-border bg-void/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="rounded-lg px-3 py-3 font-mono text-sm uppercase tracking-[0.15em] text-ink-dim transition-colors hover:bg-panel hover:text-ink"
                >
                  {t(link.label, link.ja)}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 font-mono text-[12px] uppercase tracking-[0.15em] text-void"
              >
                {t("Let's Talk", "相談する")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
