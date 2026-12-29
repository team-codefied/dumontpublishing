import type { Metadata } from "next";
import { BookDistributionPage } from "@/components/design/pages/book-distribution-services";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Distribution Services | Dumont Publishing",
  description:
    "Book distribution for print and eBook editions: suitable channels, metadata, pricing and territories set up with you, and listings checked after setup.",
  path: "/book-distribution-services/",
  keywords: [
    "book distribution services",
    "book distribution for authors",
    "eBook distribution",
    "print book distribution",
    "international book distribution",
    "Amazon book distribution",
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
              name: "Book distribution that puts your book where readers already shop",
              path: "/book-distribution-services/",
            },
          ]),
          serviceJsonLd({
            title: "Book distribution that puts your book where readers already shop",
            metaDescription:
              "Book distribution for print and eBook editions: suitable channels, metadata, pricing and territories set up with you, and listings checked after setup.",
            slug: "book-distribution-services",
            keyword: "book distribution services",
          }),
        ]}
      />
      <BookDistributionPage />
    </>
  );
}
