import type { Metadata } from "next";
import { BookFormattingPage } from "@/components/design/pages/book-formatting-typesetting-services";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Formatting and Typesetting Services | Dumont Publishing",
  description:
    "Book formatting and typesetting for paperback, hardcover and eBook. You review a proof, and files are prepared for Amazon KDP and IngramSpark.",
  path: "/book-formatting-typesetting-services/",
  keywords: [
    "book formatting and typesetting services",
    "book formatting services",
    "book typesetting",
    "eBook formatting",
    "paperback formatting",
    "interior book design",
    "KDP formatting",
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
              name: "Book formatting and typesetting that readers never notice",
              path: "/book-formatting-typesetting-services/",
            },
          ]),
          serviceJsonLd({
            title: "Book formatting and typesetting that readers never notice",
            metaDescription:
              "Book formatting and typesetting for paperback, hardcover and eBook. You review a proof, and files are prepared for Amazon KDP and IngramSpark.",
            slug: "book-formatting-typesetting-services",
            keyword: "book formatting and typesetting services",
          }),
        ]}
      />
      <BookFormattingPage />
    </>
  );
}
