import designPages from "./designPages.generated.json";

/**
 * Structure of the Services menu: five groups of the nine redesigned
 * service pages. Each item carries the cover shown in the menu's preview.
 */
export type NavService = {
  label: string;
  slug: string;
  cover: string;
};

export type NavGroup = {
  number: string;
  name: string;
  items: NavService[];
};

export const SERVICE_GROUPS: NavGroup[] = [
  {
    number: "01",
    name: "Writing & Publishing",
    items: [
      { label: "Book Writing", slug: "book-writing-services", cover: "cover-echoes-of-home" },
      {
        label: "Book Publishing",
        slug: "book-publishing-services",
        cover: "cover-the-last-echo",
      },
    ],
  },
  {
    number: "02",
    name: "Editing",
    items: [
      {
        label: "Editing & Proofreading",
        slug: "book-editing-proofreading-services",
        cover: "cover-the-harbor-murder",
      },
    ],
  },
  {
    number: "03",
    name: "Book Design",
    items: [
      {
        label: "Book Cover Design",
        slug: "book-cover-design-services",
        cover: "cover-the-butterfly-effect",
      },
      {
        label: "Formatting & Typesetting",
        slug: "book-formatting-typesetting-services",
        cover: "cover-complete-guide-to-bonsai",
      },
    ],
  },
  {
    number: "04",
    name: "Printing",
    items: [
      {
        label: "Book Printing",
        slug: "book-printing-services",
        cover: "cover-brave-little-stories",
      },
    ],
  },
  {
    number: "05",
    name: "Marketing & Audio",
    items: [
      { label: "Book Marketing", slug: "book-marketing-services", cover: "cover-european-portuguese" },
      {
        label: "Audiobook Production",
        slug: "audiobook-production-publishing",
        cover: "cover-beyond-isfahan",
      },
      {
        label: "Book Distribution",
        slug: "book-distribution-services",
        cover: "cover-echoes-of-home",
      },
    ],
  },
];

/** The H1 and meta description of each page, used as the menu's preview text. */
export function previewFor(slug: string) {
  const page = designPages.find((entry) => entry.out === slug);
  return { heading: page?.h1 ?? "", description: page?.description ?? "" };
}

export const NAV_LINKS = {
  hybrid: { label: "Hybrid Publishing", href: "/#hybrid" },
  self: { label: "Self-Publishing", href: "/self-publishing/" },
  process: { label: "Process", href: "#process" },
  books: { label: "Our Books", href: "/#books" },
  about: { label: "About", href: "/#about" },
};
