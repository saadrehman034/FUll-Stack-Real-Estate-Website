import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import PropertyScrollShowcase from "@/components/sections/PropertyScrollShowcase";
import {
  FEATURED_PROPERTIES,
  AGENTS,
  TESTIMONIALS,
  BLOG_POSTS,
} from "@/lib/data/properties";

const Statistics = dynamic(() => import("@/components/sections/Statistics"));

const FeaturedProperties = dynamic(
  () => import("@/components/sections/FeaturedProperties")
);

const PropertyShowcase = dynamic(
  () => import("@/components/sections/PropertyShowcase")
);

const LuxuryLifestyle = dynamic(
  () => import("@/components/sections/LuxuryLifestyle")
);

const InteractiveMap = dynamic(
  () => import("@/components/sections/InteractiveMap")
);

const AgentTeam = dynamic(() => import("@/components/sections/AgentTeam"));

const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials")
);

const BlogSection = dynamic(() => import("@/components/sections/BlogSection"));

const ContactSection = dynamic(
  () => import("@/components/sections/ContactSection")
);

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* 3D scroll animation showcase — unfolds as user scrolls past the hero */}
      <PropertyScrollShowcase />
      <Statistics />
      <FeaturedProperties properties={FEATURED_PROPERTIES} />
      <PropertyShowcase />
      <LuxuryLifestyle />
      <InteractiveMap />
      <AgentTeam agents={AGENTS} />
      <Testimonials testimonials={TESTIMONIALS} />
      <BlogSection posts={BLOG_POSTS} />
      <ContactSection />
    </>
  );
}
