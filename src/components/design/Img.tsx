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
  "cover-a-life-beyond-limits": { src: "/books/a-life-beyond-limits.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-a-thousand-little-moments": { src: "/books/a-thousand-little-moments.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-behind-closed-doors": { src: "/books/behind-closed-doors.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-beyond-the-last-horizon": { src: "/books/beyond-the-last-horizon.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-the-house-beneath-the-silence": { src: "/books/the-house-beneath-the-silence.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-the-kingdom-of-forgotten-stars": { src: "/books/the-kingdom-of-forgotten-stars.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-the-little-fox-and-the-secret-forest": { src: "/books/the-little-fox-and-the-secret-forest.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
  "cover-the-power-of-starting-again": { src: "/books/the-power-of-starting-again.webp", width: 1024, height: 1536, sizes: "(min-width: 900px) 200px, 50vw" },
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
