import { FlexyPage } from "@/components/FlexyPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("ja", "flexy");

export default function MrFlexy() {
  return <FlexyPage lang="ja" />;
}
