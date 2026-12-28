import { FlexyPage } from "@/components/FlexyPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("ja", "flexy");

// Picks up new videos within the hour.
export const revalidate = 3600;

export default function MrFlexy() {
  return <FlexyPage lang="ja" />;
}
