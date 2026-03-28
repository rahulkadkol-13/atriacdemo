import { Event } from "@prisma/client";
import { CalendarDays, ExternalLink } from "lucide-react";

type EventCardProps = {
  event: Event;
};

export function EventCard({ event }: EventCardProps) {
  const isPast = event.status === "PAST";

  return (
    <article
      className={`group event-card-hover rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 ${
        isPast ? "opacity-60" : ""
      }`}
    >
      <div className="mb-5 aspect-video rounded-2xl bg-gradient-to-br from-orange-600/20 to-red-600/20" />
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="rounded-full bg-orange-500/10 px-3 py-1 text-[10px] font-bold tracking-widest text-orange-500 uppercase">
          {event.type}
        </span>
        <span className="flex items-center gap-1 text-xs text-white/40">
          <CalendarDays className="size-3" />
          {new Intl.DateTimeFormat("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }).format(event.date)}
        </span>
      </div>
      <h3 className="mb-2 text-2xl font-bold transition-colors group-hover:text-orange-500">{event.title}</h3>
      <p className="mb-4 text-sm text-white/60">{event.description}</p>
      {isPast ? (
        <span className="inline-flex rounded-full bg-zinc-800 px-3 py-1 text-xs font-bold tracking-wide text-zinc-300 uppercase">
          Concluded
        </span>
      ) : (
        <a
          className="inline-flex items-center gap-1 text-sm font-bold text-white hover:text-orange-400"
          href={event.registerUrl ?? "#"}
          target="_blank"
          rel="noreferrer"
        >
          Register Now <ExternalLink className="size-4" />
        </a>
      )}
    </article>
  );
}
