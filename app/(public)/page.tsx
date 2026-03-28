import { AboutSection } from "@/components/sections/AboutSection";
import { AnnouncementsSection } from "@/components/sections/AnnouncementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [events, announcements, team, gallery] = await Promise.all([
    prisma.event.findMany({ orderBy: { date: "asc" } }),
    prisma.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.teamMember.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
    prisma.galleryImage.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
  ]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <EventsSection events={events} />
      <AnnouncementsSection items={announcements} />
      <TeamSection members={team} />
      <GallerySection items={gallery} />
      <ContactSection />
    </>
  );
}
