import { createTRPCRouter } from "@/server/trpc";

import { announcementsRouter } from "./announcements";
import { blogRouter } from "./blog";
import { eventsRouter } from "./events";
import { galleryRouter } from "./gallery";
import { teamRouter } from "./team";

export const appRouter = createTRPCRouter({
  events: eventsRouter,
  team: teamRouter,
  blog: blogRouter,
  announcements: announcementsRouter,
  gallery: galleryRouter,
});

export type AppRouter = typeof appRouter;
