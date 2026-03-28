"use client";

import { LayoutDashboard, Megaphone, Users, CalendarDays, Images, LogOut } from "lucide-react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

const links = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Events", href: "/admin/events", icon: CalendarDays },
  { label: "Team", href: "/admin/team", icon: Users },
  { label: "Announcements", href: "/admin/announcements", icon: Megaphone },
  { label: "Gallery", href: "/admin/gallery", icon: Images },
];

type AdminSidebarProps = {
  name?: string | null;
  image?: string | null;
};

export function AdminSidebar({ name, image }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-white/10 bg-black p-4">
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <img src="/logo.png" alt="ATRIAC" className="h-8 w-auto" />
        <div>
          <p className="text-sm text-white/60">ATRIAC</p>
          <p className="font-semibold">Admin Panel</p>
        </div>
      </div>

      <nav className="mt-6 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                active ? "bg-orange-500 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="size-4" /> {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex size-9 items-center justify-center overflow-hidden rounded-full bg-white/10">
            {image ? <img src={image} alt="User" className="h-full w-full object-cover" /> : <span>{name?.[0] ?? "A"}</span>}
          </div>
          <p className="text-sm font-medium">{name ?? "Admin"}</p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-sm hover:bg-white/10"
        >
          <LogOut className="size-4" /> Sign Out
        </button>
      </div>
    </aside>
  );
}
