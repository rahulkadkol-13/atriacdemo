import { TeamCard } from "@/components/cards/TeamCard";
import { mockTeam } from "@/lib/data/mock-data";

export default function TeamPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-32 pb-20">
      <h1 className="mb-8 text-5xl font-bold">Our Team</h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {mockTeam.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  );
}
