import type { Metadata } from "next";
import { BookEditingPage } from "@/components/design/pages/book-editing-proofreading-services";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Book Editing and Proofreading Services | Dumont Publishing",
  description:
    "Developmental, line and copy editing plus proofreading for fiction and nonfiction. We assess your manuscript first, and you decide which changes to keep.",
  path: "/book-editing-proofreading-services/",
  keywords: [
    "book editing and proofreading services",
    "book editing services",
    "proofreading services",
    "developmental editing",
    "line editing",
    "copyediting",
    "manuscript editing",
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
              name: "Book editing and proofreading, from the big picture to the last comma",
              path: "/book-editing-proofreading-services/",
            },
          ]),
          serviceJsonLd({
            title: "Book editing and proofreading, from the big picture to the last comma",
            metaDescription:
              "Developmental, line and copy editing plus proofreading for fiction and nonfiction. We assess your manuscript first, and you decide which changes to keep.",
            slug: "book-editing-proofreading-services",
            keyword: "book editing and proofreading services",
          }),
        ]}
      />
      <BookEditingPage />
    </>
  );
}
