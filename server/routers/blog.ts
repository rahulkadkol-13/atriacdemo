import { z } from "zod";

import { adminProcedure, createTRPCRouter, publicProcedure } from "@/server/trpc";

const blogInput = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  excerpt: z.string().min(10),
  content: z.string().min(10),
  imageUrl: z.string().url().optional().or(z.literal("")),
  published: z.boolean().default(false),
});

export const blogRouter = createTRPCRouter({
  published: publicProcedure.query(({ ctx }) =>
    ctx.prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
    })
  ),
  list: adminProcedure.query(({ ctx }) =>
    ctx.prisma.blogPost.findMany({
      orderBy: { publishedAt: "desc" },
    })
  ),
  create: adminProcedure.input(blogInput).mutation(({ ctx, input }) =>
    ctx.prisma.blogPost.create({
      data: {
        ...input,
        imageUrl: input.imageUrl || null,
      },
    })
  ),
});
