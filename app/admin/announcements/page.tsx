"use client";

import { useEffect, useState } from "react";

import { trpcClient } from "@/lib/trpc-client";
import type { Announcement } from "@prisma/client";

export default function AdminAnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const data = await trpcClient.announcements.list.query();
      setItems(data);
    } catch (err) {
      console.error("Failed to fetch announcements:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  return (
    <section>
      <h1 className="mb-6 text-4xl font-bold">Announcements Manager</h1>
      {error && (
        <div className="mb-4 rounded-lg bg-red-500/20 p-4 text-red-300 border border-red-500/30">
          <p className="text-sm font-semibold">Error:</p>
          <p className="text-xs">{error}</p>
        </div>
      )}
      {success && (
        <div className="mb-4 rounded-lg bg-green-500/20 p-4 text-green-300 border border-green-500/30">
          <p className="text-sm">{success}</p>
        </div>
      )}
      <form
        className="mb-6 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 md:grid-cols-3"
        onSubmit={async (event) => {
          event.preventDefault();
          setError("");
          setSuccess("");
          const form = event.currentTarget;
          const formData = new FormData(form);
          try {
            await trpcClient.announcements.create.mutate({
              tag: String(formData.get("tag") ?? ""),
              title: String(formData.get("title") ?? ""),
              link: String(formData.get("link") ?? ""),
            });
            setSuccess("Announcement saved successfully.");
            form.reset();
            await fetchAnnouncements();
          } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Unknown error occurred";
            setError(errorMessage);
            console.error("Announcement create error:", err);
          }
        }}
      >
        <input name="tag" placeholder="Tag" className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm" required />
        <input name="title" placeholder="Title" className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm" required />
        <input name="link" placeholder="Link (optional)" className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm" />
        <button className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold hover:bg-orange-600 md:col-span-3 md:w-fit">
          Add Announcement
        </button>
      </form>

      {loading ? (
        <p className="text-white/60">Loading announcements...</p>
      ) : (
        <div className="space-y-3">
          {items.length === 0 ? (
            <p className="text-white/60">No announcements yet.</p>
          ) : (
            items.map((item) => (
              <article key={item.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-orange-400 uppercase">{item.tag}</p>
                  <p className="font-semibold">{item.title}</p>
                  {item.link && <a href={item.link} className="text-xs text-blue-400 hover:underline">{item.link}</a>}
                </div>
                <button
                  onClick={async () => {
                    try {
                      await trpcClient.announcements.delete.mutate({ id: item.id });
                      setSuccess("Announcement deleted successfully.");
                      await fetchAnnouncements();
                    } catch (err) {
                      setError("Failed to delete announcement.");
                    }
                  }}
                  className="rounded bg-red-500/20 px-3 py-1 text-red-300 hover:bg-red-500/30"
                >
                  Delete
                </button>
              </article>
            ))
          )}
        </div>
      )}
    </section>
  );
}
