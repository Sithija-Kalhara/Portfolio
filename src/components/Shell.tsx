import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@/app/globals.css";
import { LangProvider } from "@/lib/i18n";
import type { Lang } from "@/data/site";

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang={lang} className="dark scroll-smooth">
      <body className="font-body antialiased bg-void text-ink">
        <LangProvider value={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
