import { z } from "zod";

import { adminProcedure, createTRPCRouter, publicProcedure } from "@/server/trpc";

const announcementInput = z.object({
  tag: z.string().min(2),
  title: z.string().min(3),
  link: z.string().url().optional().or(z.literal("")),
});

export const announcementsRouter = createTRPCRouter({
  latest: publicProcedure.query(({ ctx }) =>
    ctx.prisma.announcement.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
    })
  ),
  list: adminProcedure.query(({ ctx }) =>
    ctx.prisma.announcement.findMany({
      orderBy: { createdAt: "desc" },
    })
  ),
  create: adminProcedure.input(announcementInput).mutation(({ ctx, input }) =>
    ctx.prisma.announcement.create({
      data: {
        ...input,
        link: input.link || null,
      },
    })
  ),
  delete: adminProcedure
    .input(z.object({ id: z.string().cuid() }))
    .mutation(({ ctx, input }) => ctx.prisma.announcement.delete({ where: { id: input.id } })),
});
