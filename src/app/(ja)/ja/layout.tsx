import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import type { Viewport } from "next";
import { Shell } from "@/components/Shell";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("ja");
export const viewport: Viewport = { themeColor: "#13284a" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ja">{children}</Shell>;
}
