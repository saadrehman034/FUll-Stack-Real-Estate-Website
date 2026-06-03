import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data/properties";
import { formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-[#0F172A] pt-20">
      {/* Hero */}
      <div className="relative h-[55vh] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />

        <Link
          href="/blog"
          className="absolute top-6 left-6 z-10 flex items-center gap-2 text-white/80 hover:text-[#6366F1] transition-colors bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full"
        >
          <ChevronLeft size={18} />
          <span className="text-sm">The Journal</span>
        </Link>

        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-4xl mx-auto">
          <span className="label-accent block mb-3">{post.category}</span>
          <h1
            className="text-3xl md:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {post.title}
          </h1>
        </div>
      </div>

      {/* Article */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Meta */}
        <div className="flex items-center gap-4 pb-8 mb-8 border-b border-[#6366F1]/10">
          {post.authorPhoto && (
            <Image
              src={post.authorPhoto}
              alt={post.author}
              width={48}
              height={48}
              className="rounded-full ring-1 ring-[#6366F1]/30"
            />
          )}
          <div>
            <p className="text-white font-medium">{post.author}</p>
            <p className="text-[#94A3B8] text-sm">
              {formatDate(post.publishedAt)} · {post.readTime}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-gold max-w-none">
          <p className="text-[#94A3B8] text-lg leading-relaxed mb-6">
            {post.excerpt}
          </p>
          <p className="text-[#94A3B8] leading-relaxed mb-6">
            The ultra-luxury real estate market continues to evolve at a
            remarkable pace. As global wealth becomes increasingly concentrated
            among a smaller cohort of ultra-high-net-worth individuals, the
            demand for the world&apos;s finest residential properties shows no
            signs of abating. What has changed, however, is the nature of that
            demand — its sophistication, its global reach, and its increasingly
            nuanced relationship with lifestyle, privacy, and legacy.
          </p>
          <p className="text-[#94A3B8] leading-relaxed mb-6">
            At Prestige Estates, we operate exclusively within the
            ultra-premium segment — properties priced at $10 million and above,
            each representing a unique combination of architectural
            distinction, locational prestige, and investment merit. Our
            perspective on the market is therefore one of intimate familiarity
            with both its finest offerings and the individuals who aspire to
            own them.
          </p>
          <h2
            className="text-white text-2xl font-bold mb-4 mt-8"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            The Primacy of Privacy
          </h2>
          <p className="text-[#94A3B8] leading-relaxed mb-6">
            Perhaps the most pronounced trend across all luxury markets is the
            surging premium commanded by privacy. Gated compounds, private
            drives, significant setbacks from public roads — features that were
            once considered merely desirable are now frequently non-negotiable
            for our most discerning clients. This has driven significant price
            differentiation between otherwise comparable properties based
            solely on their privacy characteristics.
          </p>
          <p className="text-[#94A3B8] leading-relaxed">
            The off-market segment — properties that are never publicly listed —
            has grown to represent a substantial portion of ultra-luxury
            transactions. For buyers and sellers alike, the ability to transact
            discreetly has become as valuable as any physical attribute of the
            property itself. This is an arena where relationships and
            reputation are the only currency that matters.
          </p>
        </div>

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-[#6366F1]/10">
          <Link
            href="/blog"
            className="flex items-center gap-2 text-[#6366F1] hover:text-[#818CF8] transition-colors"
          >
            <ChevronLeft size={18} />
            <span>Back to The Journal</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
