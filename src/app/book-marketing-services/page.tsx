import type { Metadata } from "next";
import { BookMarketingPage } from "@/components/design/pages/book-marketing-services";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Marketing Services | Dumont Publishing",
  description:
    "Book marketing for authors: launch plans, author branding, social media, Amazon listing support and review outreach, with honest reporting.",
  path: "/book-marketing-services/",
  keywords: [
    "book marketing services",
    "book launch marketing",
    "author branding",
    "social media book marketing",
    "Amazon book marketing",
    "book promotion",
    "book review outreach",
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
              name: "Book marketing that helps the right readers find your book",
              path: "/book-marketing-services/",
            },
          ]),
          serviceJsonLd({
            title: "Book marketing that helps the right readers find your book",
            metaDescription:
              "Book marketing for authors: launch plans, author branding, social media, Amazon listing support and review outreach, with honest reporting.",
            slug: "book-marketing-services",
            keyword: "book marketing services",
          }),
        ]}
      />
      <BookMarketingPage />
    </>
  );
}
