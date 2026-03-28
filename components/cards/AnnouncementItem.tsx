import { Announcement } from "@prisma/client";
import { ArrowRight } from "lucide-react";

type AnnouncementItemProps = {
  item: Announcement;
};

export function AnnouncementItem({ item }: AnnouncementItemProps) {
  return (
    <article className="group flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] p-6 hover:border-white/20">
      <div>
        <p className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">{item.tag}</p>
        <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm italic text-white/40">
          {new Intl.DateTimeFormat("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }).format(item.createdAt)}
        </span>
        <a
          href={item.link ?? "#"}
          className="rounded-full bg-white/5 p-3 transition hover:bg-white hover:text-black"
          target="_blank"
          rel="noreferrer"
          aria-label="Open announcement"
        >
          <ArrowRight className="size-4" />
        </a>
      </div>
    </article>
  );
}
