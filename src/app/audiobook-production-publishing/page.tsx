import type { Metadata } from "next";
import { AudiobookProductionPage } from "@/components/design/pages/audiobook-production-publishing";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Audiobook Production Services | Dumont Publishing",
  description:
    "Audiobook production for authors: a voice chosen with you, script preparation, recording, editing and mastering, prepared for Audible and Spotify.",
  path: "/audiobook-production-publishing/",
  keywords: [
    "audiobook production services",
    "audiobook narration",
    "audiobook publishing",
    "AI audiobook narration",
    "audiobook editing and mastering",
    "turn a book into an audiobook",
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Services", path: "/services/" },
            {
              name: "Audiobook production that gives your book a voice",
              path: "/audiobook-production-publishing/",
            },
          ]),
          serviceJsonLd({
            title: "Audiobook production that gives your book a voice",
            metaDescription:
              "Audiobook production for authors: a voice chosen with you, script preparation, recording, editing and mastering, prepared for Audible and Spotify.",
            slug: "audiobook-production-publishing",
            keyword: "audiobook production services",
          }),
        ]}
      />
      <AudiobookProductionPage />
    </>
  );
}
