import { z } from "zod";

import { adminProcedure, createTRPCRouter, publicProcedure } from "@/server/trpc";

const galleryInput = z.object({
  url: z.string().url(),
  caption: z.string().optional(),
});

export const galleryRouter = createTRPCRouter({
  list: publicProcedure.query(({ ctx }) =>
    ctx.prisma.galleryImage.findMany({
      orderBy: { createdAt: "desc" },
      take: 24,
    })
  ),
  create: adminProcedure.input(galleryInput).mutation(({ ctx, input }) =>
    ctx.prisma.galleryImage.create({
      data: {
        ...input,
        caption: input.caption || null,
      },
    })
  ),
  delete: adminProcedure
    .input(z.object({ id: z.string().cuid() }))
    .mutation(({ ctx, input }) => ctx.prisma.galleryImage.delete({ where: { id: input.id } })),
});
