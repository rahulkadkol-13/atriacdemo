import Link from "next/link";

import { mockBlogs } from "@/lib/data/mock-data";

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-32 pb-20">
      <h1 className="mb-8 text-5xl font-bold">Blog</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {mockBlogs.map((post) => (
          <article key={post.id} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-white/50">{new Intl.DateTimeFormat("en-IN").format(post.publishedAt)}</p>
            <h2 className="mt-2 text-2xl font-bold">{post.title}</h2>
            <p className="mt-3 text-white/70">{post.excerpt}</p>
            <Link href="#" className="mt-4 inline-block font-semibold text-orange-400">Read More</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
