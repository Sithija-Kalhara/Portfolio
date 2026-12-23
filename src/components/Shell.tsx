import "@/app/globals.css";
import { anek, sinhala } from "@/lib/fonts";
import { themeScript } from "@/lib/sky";
import type { Lang } from "@/data/site";

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} data-theme="day" className={`${anek.variable} ${sinhala.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
