import Image from "next/image";
import { Book } from "@/components/ui/Book";
import { books } from "@/content/books";
import { landing } from "@/content/landing";
import { eyebrow, h2, wrap } from "./styles";

/** "How it works": four numbered stages. */
export function Process() {
  const { process } = landing;
  return (
    <section id="process" className={`${wrap} scroll-mt-4 py-[6rem]`}>
      <p data-fade className={`${eyebrow} text-center text-wine`}>
        {process.label}
      </p>
      <h2 data-fade data-delay="0.05" className={`${h2} mt-2 mb-14 text-center`}>
        {process.title}
      </h2>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((step, index) => (
          <li key={step.title} data-fade data-y="36" data-delay={index * 0.1}>
            <span aria-hidden className="block font-display text-[3.5rem] leading-none text-wine">
              {step.numeral}
            </span>
            <h3 className="mt-3 mb-1.5 font-display text-[1.625rem] font-semibold">{step.title}</h3>
            <p className="text-prose">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** "Our Books": the eight supplied covers on a dark photographic backdrop. */
export function BooksShowcase() {
  const { books: copy } = landing;
  return (
    <section id="books" className="relative isolate scroll-mt-4 overflow-hidden text-[#ede6d6]">
      <Image src="/home/books-backdrop.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(27,36,51,.9),rgba(27,36,51,.94))]" />

      <div className={`${wrap} py-[6rem]`}>
        <p data-fade className={`${eyebrow} text-center text-[#d9a9a0]`}>
          {copy.label}
        </p>
        <h2 data-fade data-delay="0.05" className={`${h2} mt-2 mb-14 text-center text-[#fbf7ee]`}>
          {copy.title}
        </h2>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {books.map((book, index) => (
            <li key={book.slug} data-fade data-y="50" data-delay={(index % 4) * 0.08} className="book-hover">
              <Book
                slug={book.slug}
                sizes="(min-width: 1024px) 18vw, 42vw"
                depth={20}
                angle={-18}
              />
              <p className="mt-7 font-display text-[1.375rem] leading-tight">{book.title}</p>
              <p className="mt-1 text-[0.9375rem] text-[#b9b2a3]">
                {book.author} · {book.genre}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
