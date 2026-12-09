/**
 * Homepage copy, from the "Dumont Publishing — Homepage Mockup" design.
 *
 * The mockup contained unfilled placeholders — [X]% royalty, [N] days,
 * [PRICE], [WEEKS], founder and company details, a client quote and Amazon
 * links. None of those figures were invented: wherever the mockup depended on
 * one, the line is either reworded to say only what the mockup supports, or
 * left out. The list of what to supply is at the bottom of this file.
 */

export const landing = {
  announcement:
    "Hybrid publishing · Selective by design · You keep your rights and earn higher royalties",

  nav: [
    { label: "Hybrid Publishing", href: "#hybrid" },
    { label: "Self-Publishing", href: "/services/" },
    { label: "Process", href: "#process" },
    { label: "Our Books", href: "#books" },
    { label: "About", href: "#about" },
  ],
  navCta: { label: "Submit a Manuscript", href: "#consult" },

  hero: {
    eyebrow: "Hybrid publisher · US & Europe",
    title: "The standards of a traditional publisher. The royalties of self-publishing.",
    accent: "royalties",
    text: "You invest in your book’s production. We bring editorial rigour, our imprint, worldwide distribution and a launch plan, and pay you royalties on net receipts.",
    primary: { label: "Submit Your Manuscript", href: "#consult" },
    secondary: { label: "How Hybrid Works", href: "#hybrid" },
    checks: [
      "Every manuscript reviewed by an editor",
      "Royalties paid on net receipts",
      "A plain-English agreement",
    ],
    note: {
      text: "Prefer to keep your own imprint?",
      link: { label: "Explore our self-publishing services →", href: "/services/" },
    },
    imageAlt: "Marble busts lining the dark wooden bookshelves of a historic library",
  },

  distribution: {
    label: "Distributed through",
    outlets: ["Amazon", "IngramSpark", "Barnes & Noble", "Apple Books", "Kobo", "Audible"],
  },

  hybrid: {
    label: "Why hybrid",
    title: "The best of both publishing worlds",
    text: "We follow the Independent Book Publishers Association’s Hybrid Publisher Criteria, so you can hold us to a published standard.",
    imageAlt: "Five vintage cloth-bound books stacked on a white table",
    columns: ["Traditional", "Dumont Publishing (hybrid)", "Self-publishing"],
    rows: [
      ["Who pays for production", "Publisher", "You, one fixed fee", "You"],
      [
        "Royalties",
        "Typically 7–15%",
        "Above traditional rates, on net receipts",
        "Up to 70% (retailer rates)",
      ],
      ["Selective / vetted", "Yes, agent required", "Yes, direct submission", "No"],
      ["Professional editing & design", "Included", "Included", "You hire it"],
      ["Imprint & distribution", "Publisher’s", "Our imprint, bookstore & online", "Mostly online"],
    ],
  },

  paths: {
    label: "Choose your path",
    title: "Two ways to publish with us",
    hybrid: {
      eyebrow: "Selective · By submission",
      title: "Hybrid Publishing",
      text: "For authors who want a publisher’s imprint, editorial rigour and bookstore reach, with royalties far above traditional rates.",
      points: [
        "Published under the Dumont imprint & ISBNs",
        "Royalties on net receipts",
        "Launch & marketing plan included",
      ],
      cta: { label: "Submit a Manuscript", href: "#consult" },
    },
    self: {
      eyebrow: "Open to all authors",
      title: "Self-Publishing Services",
      text: "For authors who want full control. You hire our editors and designers for exactly what you need, and publish under your own name.",
      points: [
        "Your imprint, your ISBN, 100% of your royalties",
        "Packages or individual services",
        "Fixed written quote before you commit",
      ],
      cta: { label: "Explore Our Services", href: "/services/" },
    },
    servicesTitle: "Services available on either path",
    services: [
      {
        title: "Ghostwriting",
        text: "From interviews or rough notes to a finished manuscript in your voice.",
        href: "/ghostwriting-services/",
      },
      {
        title: "Editing & Proofreading",
        text: "Developmental, line and copy editing, then a final proofread.",
        href: "/book-editing-proofreading-services/",
      },
      {
        title: "Cover & Interior Design",
        text: "Original covers and typeset interiors for print and eBook.",
        href: "/book-cover-design-services/",
      },
      {
        title: "Publishing & Distribution",
        text: "Amazon, IngramSpark and retailers worldwide, under our imprint or yours.",
        href: "/book-publishing-services/",
      },
      {
        title: "Printing",
        text: "Paperback, hardcover and illustrated editions, in short or long runs.",
        href: "/book-printing-services/",
      },
      {
        title: "Marketing & Audiobooks",
        text: "Launch plans, author websites and narrated audiobook production.",
        href: "/book-marketing-services/",
      },
    ],
  },

  band: {
    quote: "We take on fewer books, so every one we publish gets the attention it deserves.",
    credit: "Dumont Publishing · Hybrid publisher",
  },

  process: {
    label: "How it works",
    title: "From submission to bookshop shelf",
    steps: [
      {
        numeral: "I",
        title: "Submission & review",
        text: "An editor reads your sample. We only take on books we believe can sell.",
      },
      {
        numeral: "II",
        title: "Clear agreement",
        text: "A plain-English contract: one fixed fee, your royalty rate, your rights.",
      },
      {
        numeral: "III",
        title: "Editing & design",
        text: "Your named editor and designer work to trade-publishing standards.",
      },
      {
        numeral: "IV",
        title: "Publication",
        text: "Released under our imprint and ISBNs, with a marketing plan and regular royalty statements.",
      },
    ],
  },

  books: {
    label: "From our authors",
    title: "Books we’ve helped bring to life",
  },

  about: {
    label: "Who you’ll work with",
    title: "A small, selective house with real people behind every book",
    paragraphs: [
      "We publish a limited list each year, and every book is led by a named editor you can call, not a sales agent.",
      "We work with authors across the United States and Europe.",
    ],
  },

  faq: {
    label: "Straight answers",
    title: "Questions authors ask us",
    items: [
      {
        q: "Is hybrid publishing the same as vanity publishing?",
        a: "No. A vanity press publishes anything it’s paid for. We review every submission, decline books we don’t believe in, publish to trade standards and pay royalties well above traditional rates.",
      },
      {
        q: "Who owns the rights to my book?",
        a: "You do. Our hybrid agreement licenses publication rights, and your contract sets out the terms plainly. With self-publishing, everything is yours from day one.",
      },
      {
        q: "How much does it cost?",
        a: "Hybrid publishing is one fixed fee that depends on length and genre. Self-publishing is quoted by service or package. You get a written quote before you commit to anything.",
      },
      {
        q: "What happens if my manuscript isn’t accepted?",
        a: "We’ll tell you why, honestly, and suggest next steps. That may be revisions, a different route, or our self-publishing services if they’re a better fit.",
      },
      {
        q: "Do you guarantee sales?",
        a: "No honest publisher can. We guarantee a professionally produced book, real distribution and a launch plan, and we’ll be clear about what to expect for your genre.",
      },
    ],
  },

  consult: {
    title: "Submit your manuscript",
    text: "An editor reads every submission, and you’ll hear from us either way.",
    imageAlt: "An open book suspended in mid-air between stacks of old books in a dim bookshop",
    genres: ["Fiction", "Memoir & biography", "Business & self-help", "Children’s", "Other nonfiction"],
    stages: ["Finished manuscript", "Draft in progress", "Idea only (ghostwriting)"],
    consent:
      "I agree to Dumont Publishing using these details to reply to my enquiry.",
    submit: "Submit for Review",
    questions: { text: "Questions first?", link: { label: "Write to us", href: "/contact-us/" } },
  },

  footer: {
    explore: [
      { label: "Our Services", href: "/services/" },
      { label: "About", href: "/about-us/" },
      { label: "Blog", href: "/blog/" },
      { label: "Contact", href: "/contact-us/" },
    ],
  },
};

/**
 * Still needed from the client before these can be shown (they were
 * placeholders in the mockup):
 *  - royalty percentage, decision time, time to publication
 *  - starting prices and timelines for each service tile
 *  - founder name, portrait and background; city and country
 *  - registered company name, number and address; email and phone
 *  - a real, permitted client quote
 *  - retailer links for each book
 *  - Privacy Policy, Terms, Refund Policy and Cookie pages
 */
