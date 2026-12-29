import type { Metadata } from "next";
import { HomePage } from "@/components/design/pages/home";
import { pageMetadata } from "@/lib/seo";
import { home } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: home.seoTitle,
  description: home.metaDescription,
  path: "/",
});

export default function Page() {
  return (
    <>
      <HomePage />
    </>
  );
}
