'use client'

import Image from 'next/image'
import { ArrowRight, Clock, User } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  coverImage: string
  author: string
  publishedAt: string
  category: string
  readTime: string
}

interface BlogSectionProps {
  posts: BlogPost[]
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' as const },
  },
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className="absolute top-4 left-4 z-10 px-3 py-1 text-xs font-semibold uppercase tracking-widest rounded-full"
      style={{ backgroundColor: '#6366F1', color: '#0F172A' }}
    >
      {category}
    </span>
  )
}

function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <motion.article
      variants={itemVariants}
      className="group relative flex flex-col rounded-2xl overflow-hidden h-full"
      style={{ backgroundColor: '#1E293B', border: '1px solid rgba(99,102,241,0.12)' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '320px' }}>
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
            priority
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%)' }}
        />
        <CategoryBadge category={post.category} />
        <div
          className="absolute top-4 right-4 px-3 py-1 text-xs rounded-full"
          style={{ backgroundColor: 'rgba(10,10,10,0.75)', color: '#94A3B8', border: '1px solid rgba(255,255,255,0.1)' }}
        >
          Featured
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-7">
        {/* Meta */}
        <div className="flex items-center gap-4 mb-4 text-xs" style={{ color: '#94A3B8' }}>
          <span>{formatDate(post.publishedAt)}</span>
          <span style={{ color: 'rgba(255,255,255,0.12)' }}>•</span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-2xl font-semibold leading-snug mb-3 transition-colors duration-300 group-hover:text-[#6366F1]"
          style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          <a href={`/blog/${post.slug}`}>{post.title}</a>
        </h3>

        {/* Excerpt */}
        <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: '#94A3B8', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.25rem' }}>
          <span className="flex items-center gap-1.5 text-xs" style={{ color: '#94A3B8' }}>
            <User size={12} />
            {post.author}
          </span>
          <a
            href={`/blog/${post.slug}`}
            className="group/link flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-200"
            style={{ color: '#6366F1' }}
          >
            Read More
            <ArrowRight size={13} className="transition-transform duration-200 group-hover/link:translate-x-1" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

function SmallPost({ post }: { post: BlogPost }) {
  return (
    <motion.article
      variants={itemVariants}
      className="group flex gap-4 rounded-xl overflow-hidden p-4 transition-colors duration-200"
      style={{
        backgroundColor: '#1E293B',
        border: '1px solid rgba(99,102,241,0.08)',
      }}
      whileHover={{ borderColor: 'rgba(99,102,241,0.22)' }}
    >
      {/* Thumbnail */}
      <div className="relative flex-shrink-0 rounded-lg overflow-hidden" style={{ width: '90px', height: '90px' }}>
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="90px"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15), transparent)' }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Category + meta */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#6366F1' }}>
            {post.category}
          </span>
          <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
          <span className="text-xs" style={{ color: '#94A3B8' }}>{post.readTime}</span>
        </div>

        {/* Title */}
        <h3
          className="text-sm font-semibold leading-snug mb-1.5 transition-colors duration-300 group-hover:text-[#6366F1] line-clamp-2"
          style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          <a href={`/blog/${post.slug}`}>{post.title}</a>
        </h3>

        {/* Excerpt */}
        <p className="text-xs leading-relaxed mb-auto line-clamp-2" style={{ color: '#94A3B8' }}>
          {post.excerpt}
        </p>

        {/* Author + link */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs" style={{ color: 'rgba(161,161,170,0.6)' }}>
            {post.author}
          </span>
          <a
            href={`/blog/${post.slug}`}
            className="group/link flex items-center gap-1 text-xs font-medium transition-colors duration-200"
            style={{ color: '#6366F1' }}
          >
            Read
            <ArrowRight size={11} className="transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function BlogSection({ posts }: BlogSectionProps) {
  const featured = posts[0]
  const secondary = posts.slice(1, 4)

  return (
    <section className="py-24 px-4" style={{ backgroundColor: '#0F172A' }}>
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] mb-4" style={{ color: '#6366F1' }}>
              Insights
            </p>
            <h2
              className="text-4xl sm:text-5xl font-semibold leading-tight"
              style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              From Our{' '}
              <span className="italic" style={{ color: '#6366F1' }}>
                Journal
              </span>
            </h2>
            <div
              className="mt-5 h-px w-24"
              style={{ background: 'linear-gradient(to right, #6366F1, transparent)' }}
            />
          </div>

          <a
            href="/blog"
            className="group flex items-center gap-2 text-sm font-medium uppercase tracking-wider self-start sm:self-auto transition-colors duration-200"
            style={{ color: '#6366F1' }}
          >
            View All Articles
            <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* Layout: large screens — featured left + 3 posts right; mobile — stacked */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-6"
        >
          {/* Featured */}
          {featured && (
            <div className="lg:col-span-3">
              <FeaturedPost post={featured} />
            </div>
          )}

          {/* Secondary posts */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {secondary.map((post) => (
              <SmallPost key={post.id} post={post} />
            ))}
          </div>
        </motion.div>

        {/* Grid view for 4+ posts with no featured split — show when no distinction needed */}
        {posts.length > 4 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6"
          >
            {posts.slice(4).map((post) => (
              <motion.article
                key={post.id}
                variants={itemVariants}
                className="group rounded-2xl overflow-hidden flex flex-col"
                style={{ backgroundColor: '#1E293B', border: '1px solid rgba(99,102,241,0.08)' }}
              >
                <div className="relative overflow-hidden" style={{ height: '200px' }}>
                  <motion.div
                    className="w-full h-full"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                  >
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </motion.div>
                  <CategoryBadge category={post.category} />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-2.5 text-xs" style={{ color: '#94A3B8' }}>
                    <span>{formatDate(post.publishedAt)}</span>
                    <span className="flex items-center gap-1"><Clock size={10} />{post.readTime}</span>
                  </div>
                  <h3
                    className="text-base font-semibold leading-snug mb-2 transition-colors duration-300 group-hover:text-[#6366F1] line-clamp-2"
                    style={{ color: '#FFFFFF', fontFamily: '"Playfair Display", Georgia, serif' }}
                  >
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h3>
                  <p className="text-xs leading-relaxed flex-1 line-clamp-2 mb-4" style={{ color: '#94A3B8' }}>
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '0.875rem' }}>
                    <span className="text-xs" style={{ color: 'rgba(161,161,170,0.6)' }}>{post.author}</span>
                    <a
                      href={`/blog/${post.slug}`}
                      className="group/link flex items-center gap-1 text-xs font-medium transition-colors duration-200"
                      style={{ color: '#6366F1' }}
                    >
                      Read More
                      <ArrowRight size={11} className="transition-transform duration-200 group-hover/link:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
