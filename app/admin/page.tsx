import { mockAnnouncements, mockEvents, mockGallery, mockTeam } from "@/lib/data/mock-data";

export default function AdminDashboardPage() {
  const stats = [
    { label: "Total Events", value: mockEvents.length },
    { label: "Team Members", value: mockTeam.length },
    { label: "Announcements", value: mockAnnouncements.length },
    { label: "Gallery Images", value: mockGallery.length },
  ];

  return (
    <section>
      <h1 className="text-4xl font-bold">Dashboard</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/60">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-orange-400">{stat.value}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-white/10 text-white/60">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Type</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockEvents.slice(0, 5).map((event) => (
              <tr key={event.id} className="border-b border-white/5">
                <td className="p-4">{event.title}</td>
                <td className="p-4">{event.type}</td>
                <td className="p-4">{new Intl.DateTimeFormat("en-IN").format(event.date)}</td>
                <td className="p-4">{event.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
