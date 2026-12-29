import type { Metadata } from "next";
import { BookPrintingPage } from "@/components/design/pages/book-printing-services";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Printing Services | Dumont Publishing",
  description:
    "Book printing for paperback, hardcover and illustrated editions. Files checked, a proof for your approval, and short or larger runs to suit your project.",
  path: "/book-printing-services/",
  keywords: [
    "book printing services",
    "paperback printing",
    "hardcover printing",
    "children's book printing",
    "full-colour book printing",
    "short-run book printing",
    "print-ready files",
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
              name: "Book printing that puts finished copies in your hands",
              path: "/book-printing-services/",
            },
          ]),
          serviceJsonLd({
            title: "Book printing that puts finished copies in your hands",
            metaDescription:
              "Book printing for paperback, hardcover and illustrated editions. Files checked, a proof for your approval, and short or larger runs to suit your project.",
            slug: "book-printing-services",
            keyword: "book printing services",
          }),
        ]}
      />
      <BookPrintingPage />
    </>
  );
}
