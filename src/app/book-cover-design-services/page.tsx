import type { Metadata } from "next";
import { BookCoverDesignPage } from "@/components/design/pages/book-cover-design-services";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Cover Design Services | Dumont Publishing",
  description:
    "Book cover design for eBook, paperback and hardcover. Genre-led concepts, revisions guided by your feedback, and print and digital files for every edition.",
  path: "/book-cover-design-services/",
  keywords: [
    "book cover design services",
    "book cover design",
    "eBook cover design",
    "paperback cover design",
    "hardcover cover design",
    "book series design",
    "custom book covers",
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
              name: "Book cover design that works on a shelf, a screen and a thumbnail",
              path: "/book-cover-design-services/",
            },
          ]),
          serviceJsonLd({
            title: "Book cover design that works on a shelf, a screen and a thumbnail",
            metaDescription:
              "Book cover design for eBook, paperback and hardcover. Genre-led concepts, revisions guided by your feedback, and print and digital files for every edition.",
            slug: "book-cover-design-services",
            keyword: "book cover design services",
          }),
        ]}
      />
      <BookCoverDesignPage />
    </>
  );
}
