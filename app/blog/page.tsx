import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/data/properties";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Expert insights, market intelligence, and curated perspectives on the world of ultra-luxury real estate.",
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <div className="min-h-screen bg-[#0F172A] pt-24">
      <section className="py-20 text-center border-b border-[#6366F1]/10">
        <p className="label-accent mb-4">Expert Perspectives</p>
        <h1
          className="text-5xl md:text-6xl font-bold text-white mb-6"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          The Journal
        </h1>
        <p className="text-[#94A3B8] max-w-2xl mx-auto text-lg">
          Market intelligence, lifestyle curation, and expert insights from the
          world of ultra-luxury real estate.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Featured Post */}
        <Link href={`/blog/${featured.slug}`} className="block group mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-[#6366F1]/15 bg-[#1E293B]">
            <div className="relative h-80 lg:h-auto overflow-hidden">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-[#6366F1] text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full">
                  {featured.category}
                </span>
              </div>
            </div>
            <div className="p-10 flex flex-col justify-center">
              <p className="text-[#94A3B8] text-sm mb-3">
                {formatDate(featured.publishedAt)} · {featured.readTime}
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-[#6366F1] transition-colors leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {featured.title}
              </h2>
              <p className="text-[#94A3B8] leading-relaxed mb-6">
                {featured.excerpt}
              </p>
              <div className="flex items-center gap-3">
                {featured.authorPhoto && (
                  <Image
                    src={featured.authorPhoto}
                    alt={featured.author}
                    width={36}
                    height={36}
                    className="rounded-full ring-1 ring-[#6366F1]/30"
                  />
                )}
                <span className="text-white font-medium">{featured.author}</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Rest */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rest.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group block bg-[#1E293B] border border-[#6366F1]/10 hover:border-[#6366F1]/30 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/60 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="bg-[#6366F1]/20 border border-[#6366F1]/30 text-[#6366F1] text-xs uppercase tracking-wider px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[#94A3B8] text-xs mb-3">
                  {formatDate(post.publishedAt)} · {post.readTime}
                </p>
                <h3
                  className="text-white font-semibold text-xl mb-3 group-hover:text-[#6366F1] transition-colors leading-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {post.title}
                </h3>
                <p className="text-[#94A3B8] text-sm line-clamp-2">
                  {post.excerpt}
                </p>
                <p className="text-[#6366F1] text-sm font-medium mt-4">
                  {post.author}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
