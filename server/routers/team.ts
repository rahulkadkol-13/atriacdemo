import { z } from "zod";

import { adminProcedure, createTRPCRouter, publicProcedure } from "@/server/trpc";

const teamInput = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  imageUrl: z.string().url().optional().or(z.literal("")),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const teamRouter = createTRPCRouter({
  active: publicProcedure.query(({ ctx }) =>
    ctx.prisma.teamMember.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    })
  ),
  list: adminProcedure.query(({ ctx }) =>
    ctx.prisma.teamMember.findMany({
      orderBy: { order: "asc" },
    })
  ),
  create: adminProcedure.input(teamInput).mutation(({ ctx, input }) =>
    ctx.prisma.teamMember.create({
      data: {
        ...input,
        imageUrl: input.imageUrl || null,
      },
    })
  ),
  update: adminProcedure
    .input(teamInput.extend({ id: z.string().cuid() }))
    .mutation(({ ctx, input }) => {
      const { id, ...data } = input;
      return ctx.prisma.teamMember.update({
        where: { id },
        data: {
          ...data,
          imageUrl: data.imageUrl || null,
        },
      });
    }),
  toggleActive: adminProcedure
    .input(z.object({ id: z.string().cuid(), isActive: z.boolean() }))
    .mutation(({ ctx, input }) =>
      ctx.prisma.teamMember.update({
        where: { id: input.id },
        data: { isActive: input.isActive },
      })
    ),
  delete: adminProcedure
    .input(z.object({ id: z.string().cuid() }))
    .mutation(({ ctx, input }) => ctx.prisma.teamMember.delete({ where: { id: input.id } })),
});
