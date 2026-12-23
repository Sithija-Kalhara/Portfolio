import type { Viewport } from "next";
import { Shell } from "@/components/Shell";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en");
export const viewport: Viewport = { themeColor: "#05050a" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
