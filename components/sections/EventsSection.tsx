"use client";

import { Event } from "@prisma/client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";

import { EventCard } from "@/components/cards/EventCard";

type EventsSectionProps = {
  events: Event[];
};

export function EventsSection({ events }: EventsSectionProps) {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  const filtered = useMemo(() => {
    if (tab === "past") {
      return events.filter((event) => event.status === "PAST");
    }

    return events.filter((event) => event.status === "UPCOMING" || event.status === "ONGOING");
  }, [events, tab]);

  return (
    <section id="events" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold md:text-5xl"
          >
            Events
          </motion.h2>
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1">
            <button
              onClick={() => setTab("upcoming")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                tab === "upcoming" ? "bg-orange-500 text-white" : "text-white/70 hover:text-white"
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setTab("past")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                tab === "past" ? "bg-orange-500 text-white" : "text-white/70 hover:text-white"
              }`}
            >
              Past
            </button>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {filtered.map((event) => (
            <motion.div key={event.id} variants={{ hidden: { y: 24, opacity: 0 }, visible: { y: 0, opacity: 1 } }}>
              <EventCard event={event} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10">
          <Link href="/events" className="font-semibold text-orange-400 hover:text-orange-300">
            View All Events
          </Link>
        </div>
      </div>
    </section>
  );
}
