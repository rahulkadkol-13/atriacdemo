import { TeamMember } from "@prisma/client";
import { UserRound } from "lucide-react";

type TeamCardProps = {
  member: TeamMember;
};

export function TeamCard({ member }: TeamCardProps) {
  return (
    <article className="group text-center">
      <div className="relative mx-auto mb-4 w-fit">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-orange-600 to-red-600 opacity-0 blur-lg transition-opacity group-hover:opacity-40" />
        <div className="relative flex aspect-square w-full max-w-[200px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-10">
          <UserRound className="size-14 text-white/70" />
        </div>
      </div>
      <h3 className="text-xl font-bold">{member.name}</h3>
      <p className="text-sm font-medium text-orange-500">{member.role}</p>
    </article>
  );
}
