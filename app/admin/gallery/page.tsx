"use client";

import { useEffect, useState } from "react";

import { trpcClient } from "@/lib/trpc-client";
import type { GalleryImage } from "@prisma/client";

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        const data = await trpcClient.gallery.list.query();
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch gallery:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);
  return (
    <section>
      <h1 className="mb-6 text-4xl font-bold">Gallery Manager</h1>
      {loading ? (
        <p className="text-white/60">Loading gallery...</p>
      ) : (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.length === 0 ? (
          <p className="text-white/60">No gallery images yet.</p>
        ) : (
          items.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <img src={item.url} alt={item.caption ?? "Gallery"} className="aspect-square w-full object-cover" />
              <div className="flex items-center justify-between p-3 text-sm">
                <span className="truncate text-white/70">{item.caption ?? "Untitled"}</span>
                <button
                  onClick={async () => {
                    try {
                      await trpcClient.gallery.delete.mutate({ id: item.id });
                      setItems(items.filter((i) => i.id !== item.id));
                    } catch (err) {
                      console.error("Failed to delete image:", err);
                    }
                  }}
                  className="rounded bg-red-500/20 px-2 py-1 text-red-300 hover:bg-red-500/30"
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
      )}
    </section>
  );
}
