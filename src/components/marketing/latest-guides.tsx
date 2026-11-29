import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog-content";

/** Newest guides first, so every new post is one click from the homepage (crawl discovery). */
export function latestGuides(limit = 6) {
  return [...BLOG_POSTS]
    .sort((a, b) => (a.publishedDate < b.publishedDate ? 1 : a.publishedDate > b.publishedDate ? -1 : 0))
    .slice(0, limit);
}

export function LatestGuides({ limit = 6 }: { limit?: number }) {
  const posts = latestGuides(limit);
  if (!posts.length) return null;
  return (
    <section aria-labelledby="latest-guides-title" className="relative bg-[#ffffff] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-fuchsia-700">Guides</p>
            <h2 id="latest-guides-title" className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Latest prospecting guides
            </h2>
          </div>
          <Link href="/blog" className="text-[14px] font-semibold text-fuchsia-700 hover:underline">
            All guides
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="block h-full rounded-2xl border border-violet-100 bg-white p-4 shadow-sm transition hover:border-fuchsia-300 hover:shadow-md"
              >
                <span className="block text-[15px] font-semibold leading-snug text-slate-900">{p.title}</span>
                <span className="mt-1.5 line-clamp-2 block text-[13.5px] leading-relaxed text-slate-600">{p.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
