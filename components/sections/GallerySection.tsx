import { GalleryImage } from "@prisma/client";
import Link from "next/link";

type GallerySectionProps = {
  items: GalleryImage[];
};

export function GallerySection({ items }: GallerySectionProps) {
  return (
    <section id="gallery" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-4xl font-bold md:text-5xl">Moments</h2>
        <div className="flex gap-4 overflow-x-auto pb-3">
          {items.slice(0, 6).map((image) => (
            <img
              key={image.id}
              src={image.url}
              alt={image.caption ?? "Gallery image"}
              className="h-44 w-44 shrink-0 rounded-2xl object-cover sm:h-56 sm:w-56"
            />
          ))}
        </div>
        <div className="mt-8">
          <Link href="/gallery" className="font-semibold text-orange-400 hover:text-orange-300">
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
