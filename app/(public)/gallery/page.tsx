import { mockGallery } from "@/lib/data/mock-data";

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-32 pb-20">
      <h1 className="mb-8 text-5xl font-bold">Gallery</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {mockGallery.map((item) => (
          <img key={item.id} src={item.url} alt={item.caption ?? "Gallery"} className="aspect-square rounded-2xl object-cover" />
        ))}
      </div>
    </section>
  );
}
