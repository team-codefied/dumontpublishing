import type { Metadata } from "next";
import { BookWritingPage } from "@/components/design/pages/book-writing-services";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Writing Services | Dumont Publishing",
  description:
    "Turn your idea, notes or unfinished draft into a complete manuscript written in your voice. Fiction, nonfiction, memoir, business and children's books.",
  path: "/book-writing-services/",
  keywords: ["book writing services"],
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Services", path: "/services/" },
            { name: "Book writing that sounds like you wrote it", path: "/book-writing-services/" },
          ]),
          serviceJsonLd({
            title: "Book writing that sounds like you wrote it",
            metaDescription:
              "Turn your idea, notes or unfinished draft into a complete manuscript written in your voice. Fiction, nonfiction, memoir, business and children's books.",
            slug: "book-writing-services",
            keyword: "book writing services",
          }),
        ]}
      />
      <BookWritingPage />
    </>
  );
}
