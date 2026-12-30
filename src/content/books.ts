/** The eight supplied book covers. Titles, authors and genres are as supplied. */

export type PortfolioCategory =
  | "Fiction"
  | "Nonfiction"
  | "Children’s Books"
  | "Memoirs and Biographies"
  | "Business and Self-Help"
  | "Educational Books";

export const portfolioCategories: PortfolioCategory[] = [
  "Fiction",
  "Nonfiction",
  "Children’s Books",
  "Memoirs and Biographies",
  "Business and Self-Help",
  "Educational Books",
];

export const books = [
  {
    slug: "the-last-echo",
    title: "The Last Echo",
    author: "Daniel R. Carmichael",
    genre: "Science Fiction",
    categories: ["Fiction"],
  },
  {
    slug: "the-harbor-murder",
    title: "The Harbor Murder",
    author: "Daniel Creed",
    genre: "Mystery",
    categories: ["Fiction"],
  },
  {
    slug: "the-butterfly-effect",
    title: "The Butterfly Effect",
    author: "Ella Marlowe",
    genre: "Poetry Collection",
    categories: ["Fiction"],
  },
  {
    slug: "european-portuguese",
    title: "European Portuguese B1/B2",
    author: "Maria Costa",
    genre: "Language Learning",
    categories: ["Educational Books"],
  },
  {
    slug: "complete-guide-to-bonsai",
    title: "The Complete Guide to Bonsai",
    author: "Kenji Mori",
    genre: "How-To Guide",
    categories: ["Nonfiction"],
  },
  {
    slug: "echoes-of-home",
    title: "Echoes of Home",
    author: "Lucas Meyer",
    genre: "Historical Fiction",
    categories: ["Fiction"],
  },
  {
    slug: "beyond-isfahan",
    title: "Beyond Isfahan",
    author: "Lina Farzad",
    genre: "Memoir",
    categories: ["Nonfiction","Memoirs and Biographies"],
  },
  {
    slug: "brave-little-stories",
    title: "Brave Little Stories",
    author: "Emily Carter",
    genre: "Children’s Book",
    categories: ["Children’s Books"],
  },
] as const satisfies readonly {
  slug: string;
  title: string;
  author: string;
  genre: string;
  categories: readonly PortfolioCategory[];
}[];

export type Book = (typeof books)[number];
export type BookSlug = Book["slug"];

export const COVER_WIDTH = 1024;
export const COVER_HEIGHT = 1536;

export const coverSrc = (slug: BookSlug) => `/books/${slug}.webp`;

export const getBook = (slug: BookSlug): Book => books.find((b) => b.slug === slug)!;

export const coverAlt = (book: Book) =>
  `Book cover of “${book.title}” by ${book.author} — ${book.genre}`;
