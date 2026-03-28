import { EventStatus, EventType } from "@prisma/client";
import { z } from "zod";

import { adminProcedure, createTRPCRouter, publicProcedure } from "@/server/trpc";

const optionalText = z.string().optional().or(z.literal(""));

const eventInput = z.object({
  title: z.string().min(3),
  description: z.string().min(3),
  type: z.nativeEnum(EventType),
  imageUrl: optionalText,
  date: z.coerce.date(),
  registerUrl: optionalText,
  status: z.nativeEnum(EventStatus),
});

export const eventsRouter = createTRPCRouter({
  list: publicProcedure.query(({ ctx }) =>
    ctx.prisma.event.findMany({
      orderBy: { date: "asc" },
    })
  ),
  upcoming: publicProcedure.query(({ ctx }) =>
    ctx.prisma.event.findMany({
      where: { status: { in: [EventStatus.UPCOMING, EventStatus.ONGOING] } },
      orderBy: { date: "asc" },
      take: 6,
    })
  ),
  past: publicProcedure.query(({ ctx }) =>
    ctx.prisma.event.findMany({
      where: { status: EventStatus.PAST },
      orderBy: { date: "desc" },
      take: 6,
    })
  ),
  create: adminProcedure.input(eventInput).mutation(({ ctx, input }) =>
    ctx.prisma.event.create({
      data: {
        ...input,
        imageUrl: input.imageUrl || null,
        registerUrl: input.registerUrl || null,
      },
    })
  ),
  update: adminProcedure
    .input(eventInput.extend({ id: z.string().cuid() }))
    .mutation(({ ctx, input }) => {
      const { id, ...data } = input;
      return ctx.prisma.event.update({
        where: { id },
        data: {
          ...data,
          imageUrl: data.imageUrl || null,
          registerUrl: data.registerUrl || null,
        },
      });
    }),
  delete: adminProcedure
    .input(z.object({ id: z.string().cuid() }))
    .mutation(({ ctx, input }) => ctx.prisma.event.delete({ where: { id: input.id } })),
});
