import Image from "next/image";
import type { CSSProperties } from "react";

/** The image files used by the page designs, mapped to the files the site already serves. */
const IMAGES = {
  "logo": { src: "/brand/logo.png", width: 816, height: 297, sizes: "184px" },
  "logo-inverse": { src: "/brand/logo-inverse.png", width: 816, height: 297, sizes: "184px" },
  "monogram": { src: "/brand/monogram.png", width: 226, height: 230, sizes: "226px" },
  "hero-library": { src: "/home/hero-library.webp", width: 2200, height: 1466, sizes: "(min-width: 1200px) 1200px, 100vw" },
  "band-library": { src: "/home/band-library.webp", width: 1600, height: 2240, sizes: "100vw" },
  "books-backdrop": { src: "/home/books-backdrop.webp", width: 1600, height: 1067, sizes: "100vw" },
  "stacked-books": { src: "/home/stacked-books.webp", width: 1800, height: 1200, sizes: "(min-width: 1200px) 1152px, 100vw" },
  "open-book": { src: "/home/open-book.webp", width: 1200, height: 1800, sizes: "(min-width: 1000px) 480px, 100vw" },
  "cover-the-last-echo": { src: "/books/the-last-echo.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-the-harbor-murder": { src: "/books/the-harbor-murder.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-the-butterfly-effect": { src: "/books/the-butterfly-effect.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-european-portuguese": { src: "/books/european-portuguese.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-complete-guide-to-bonsai": { src: "/books/complete-guide-to-bonsai.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-echoes-of-home": { src: "/books/echoes-of-home.webp", width: 992, height: 1585, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-beyond-isfahan": { src: "/books/beyond-isfahan.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-brave-little-stories": { src: "/books/brave-little-stories.webp", width: 993, height: 1584, sizes: "(min-width: 900px) 200px, 50vw" },
} as const;

export type ImageName = keyof typeof IMAGES;

type ImgProps = {
  name: ImageName;
  alt: string;
  style?: CSSProperties;
  /** Load eagerly: for images at the top of the page. */
  priority?: boolean;
};

/** `<img>` from a design file, served through next/image. Decorative images pass alt="". */
export function Img({ name, alt, style, priority = false }: ImgProps) {
  const image = IMAGES[name];
  return (
    <Image
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      sizes={image.sizes}
      priority={priority}
      style={style}
    />
  );
}
