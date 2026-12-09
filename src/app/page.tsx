import type { Metadata } from "next";
import { About, Faq } from "@/components/landing/AboutFaq";
import { Consult, LandingFooter } from "@/components/landing/Consult";
import { Distribution, Hero } from "@/components/landing/Hero";
import { Hybrid, Paths, QuoteBand } from "@/components/landing/Hybrid";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { BooksShowcase, Process } from "@/components/landing/Showcase";
import { home } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: home.seoTitle,
  description: home.metaDescription,
  path: "/",
});

/**
 * The homepage follows the "Dumont Publishing — Homepage Mockup" design and
 * brings its own header and footer (the site-wide ones step aside on "/").
 */
export default function HomePage() {
  return (
    <div className="home-root bg-cream font-garamond text-[1.125rem] leading-[1.6] text-ink">
      <LandingHeader />
      <Hero />
      <Distribution />
      <Hybrid />
      <Paths />
      <QuoteBand />
      <Process />
      <BooksShowcase />
      <About />
      <Faq />
      <Consult />
      <LandingFooter />
    </div>
  );
}
