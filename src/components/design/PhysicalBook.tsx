import Image from "next/image";
import { COVER_HEIGHT, COVER_WIDTH, coverAlt, coverSrc, getBook, type BookSlug } from "@/content/books";

/**
 * A supplied cover set as a physical hardback: spine hinge, page block on the
 * right and bottom edges, and a grounded shadow. Plain 2D CSS, so it paints
 * reliably everywhere. The cover art itself is never cropped or redrawn.
 */
export function PhysicalBook({ slug, sizes }: { slug: BookSlug; sizes: string }) {
  const book = getBook(slug);
  return (
    <div className="pbook">
      <div className="pbook__pages" aria-hidden="true" />
      <div className="pbook__cover">
        <Image src={coverSrc(slug)} alt={coverAlt(book)} width={COVER_WIDTH} height={COVER_HEIGHT} sizes={sizes} />
      </div>
    </div>
  );
}
