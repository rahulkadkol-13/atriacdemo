import { EventCard } from "@/components/cards/EventCard";
import { mockEvents } from "@/lib/data/mock-data";

export default function EventsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-32 pb-20">
      <h1 className="mb-8 text-5xl font-bold">All Events</h1>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {mockEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
