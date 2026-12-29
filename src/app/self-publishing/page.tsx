import type { Metadata } from "next";
import { SelfPublishingPage } from "@/components/design/pages/self-publishing";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Self-Publishing Services | Dumont Publishing",
  description:
    "Editing, cover design, formatting and publishing setup for 1 fixed fee. You publish in your own accounts and keep 100% of your rights and royalties.",
  path: "/self-publishing/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Self-Publishing", path: "/self-publishing/" }])} />
      <SelfPublishingPage />
    </>
  );
}
