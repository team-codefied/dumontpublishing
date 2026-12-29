import type { Metadata } from "next";
import { BookPublishingPage } from "@/components/design/pages/book-publishing-services";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Publishing Services | Dumont Publishing",
  description:
    "eBook, paperback and hardcover publishing. We handle ISBNs, metadata, files and submission to Amazon KDP and IngramSpark, and you approve every step.",
  path: "/book-publishing-services/",
  keywords: [
    "book publishing services",
    "publish a book",
    "Amazon KDP publishing",
    "eBook publishing",
    "paperback publishing",
    "hardcover publishing",
    "ISBN and metadata",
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
              name: "Book publishing, from finished manuscript to release day",
              path: "/book-publishing-services/",
            },
          ]),
          serviceJsonLd({
            title: "Book publishing, from finished manuscript to release day",
            metaDescription:
              "eBook, paperback and hardcover publishing. We handle ISBNs, metadata, files and submission to Amazon KDP and IngramSpark, and you approve every step.",
            slug: "book-publishing-services",
            keyword: "book publishing services",
          }),
        ]}
      />
      <BookPublishingPage />
    </>
  );
}
