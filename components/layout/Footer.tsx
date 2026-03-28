import { Icon } from "@iconify/react";
import Link from "next/link";

const socialLinks = [
  { icon: "mdi:instagram", href: "https://instagram.com" },
  { icon: "mdi:twitter", href: "https://x.com" },
  { icon: "mdi:github", href: "https://github.com" },
  { icon: "mdi:linkedin", href: "https://linkedin.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <img src="/logo.png" alt="ATRIAC" className="h-8 w-auto" />
          <p className="mt-4 max-w-md text-sm text-white/60">
            The AI community of Atria Institute of Technology. Building a future powered by intelligence and ethics.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.icon}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition hover:bg-orange-500"
              >
                <Icon icon={link.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wide text-white/80 uppercase">Navigation</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/team">Team</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wide text-white/80 uppercase">Institute</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li>Atria Institute of Technology</li>
            <li>Bengaluru, India</li>
            <li>ATRIAC AI Club</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-3 border-t border-white/5 pt-6 text-sm text-white/50 md:flex-row">
        <p>© 2025 ATRIAC AI Club. All rights reserved.</p>
        <p>Designed with ❤ for the Atria Community.</p>
      </div>
    </footer>
  );
}
