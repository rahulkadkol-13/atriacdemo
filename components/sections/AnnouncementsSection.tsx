"use client";

import { Announcement } from "@prisma/client";
import { motion } from "framer-motion";

import { AnnouncementItem } from "@/components/cards/AnnouncementItem";

type AnnouncementsSectionProps = {
  items: Announcement[];
};

export function AnnouncementsSection({ items }: AnnouncementsSectionProps) {
  return (
    <section id="announcements" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-4xl font-bold md:text-5xl"
        >
          Announcements
        </motion.h2>
        <div className="space-y-4">
          {items.map((item) => (
            <AnnouncementItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
