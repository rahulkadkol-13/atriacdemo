"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";

const links = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Announcements", href: "#announcements" },
  { label: "Our Team", href: "#team" },
];

export function Navbar() {
  return (
    <header className="nav-blur fixed top-0 z-50 h-20 w-full border-b border-white/5">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="ATRIAC Logo" className="h-10 w-auto" />
          <span className="text-xl font-bold tracking-tighter">ATRIAC</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-white/70 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <Button asChild className="rounded-full bg-white font-bold text-black hover:bg-orange-500 hover:text-white">
          <a href="#contact">Join the Club</a>
        </Button>
      </div>
    </header>
  );
}
