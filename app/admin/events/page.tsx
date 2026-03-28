"use client";

import { useEffect, useState } from "react";

import { EventForm } from "@/components/admin/EventForm";
import { trpcClient } from "@/lib/trpc-client";
import type { Event } from "@prisma/client";

export default function AdminEventsPage() {
  const [showForm, setShowForm] = useState(false);
  const [items, setItems] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await trpcClient.events.list.query();
      setItems(data);
    } catch (err) {
      console.error("Failed to fetch events:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-4xl font-bold">Events Manager</h1>
        <button
          onClick={() => setShowForm((value) => !value)}
          className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold hover:bg-orange-600"
        >
          Add New Event
        </button>
      </div>

      {showForm ? (
        <EventForm
          onSubmit={async (values) => {
            try {
              await trpcClient.events.create.mutate({
                title: values.title,
                description: values.description,
                type: values.type,
                date: new Date(values.date),
                status: values.status,
                registerUrl: values.registerUrl,
                imageUrl: values.imageUrl,
              });
              alert("Event saved successfully.");
              setShowForm(false);
              await fetchEvents();
            } catch (err) {
              const message = err instanceof Error ? err.message : "Failed to save event.";
              alert(message);
            }
          }}
        />
      ) : null}

      {loading ? (
        <p className="text-white/60 mt-6">Loading events...</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-white/10 text-white/60">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Type</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-white/60">
                    No events yet.
                  </td>
                </tr>
              ) : (
                items.map((event) => (
                  <tr key={event.id} className="border-b border-white/5">
                    <td className="p-4">{event.title}</td>
                    <td className="p-4">{event.type}</td>
                    <td className="p-4">{new Intl.DateTimeFormat("en-IN").format(event.date)}</td>
                    <td className="p-4">{event.status}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button className="rounded bg-white/10 px-3 py-1 hover:bg-white/20">Edit</button>
                        <button
                          onClick={async () => {
                            try {
                              await trpcClient.events.delete.mutate({ id: event.id });
                              await fetchEvents();
                            } catch (err) {
                              alert("Failed to delete event.");
                            }
                          }}
                          className="rounded bg-red-500/20 px-3 py-1 text-red-300 hover:bg-red-500/30"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
