import { TRPCError, initTRPC } from "@trpc/server";
import { getServerSession } from "next-auth";
import { cache } from "react";
import superjson from "superjson";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const createTRPCContext = cache(async () => {
  const session = await getServerSession(authOptions);
  return { prisma, session };
});

const t = initTRPC.context<Awaited<ReturnType<typeof createTRPCContext>>>().create({
  transformer: superjson,
});

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session?.user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  return next({
    ctx: {
      ...ctx,
      session: ctx.session,
    },
  });
});

export const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.session.user.role !== "ADMIN") {
    throw new TRPCError({ code: "FORBIDDEN" });
  }

  return next();
});
