"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { ButtonColorful } from "@/components/ui/button-colorful";

export default function PropertyScrollShowcase() {
  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{ backgroundColor: "#FAF8F4" }}
    >
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center gap-5">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A35A]" />
              <p
                className="text-xs font-semibold uppercase tracking-[0.3em]"
                style={{ color: "#1A5240" }}
              >
                Our Portfolio
              </p>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A35A]" />
            </div>

            {/* Heading */}
            <h2
              className="text-4xl md:text-6xl font-bold leading-tight"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                color: "#0F0F0F",
              }}
            >
              Experience Luxury
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #C9A35A 0%, #F5E6B8 50%, #A07E38 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontStyle: "italic",
                }}
              >
                Like Never Before
              </span>
            </h2>

            {/* Sub-text */}
            <p
              className="text-base md:text-lg max-w-xl mx-auto leading-relaxed"
              style={{
                color: "#6B7280",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Step inside the world's most coveted estates — where architecture,
              art, and nature converge in perfect harmony.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
              <Link href="/properties">
                <ButtonColorful
                  label="Browse Properties"
                  variant="vivid"
                  className="px-8 h-12 text-sm"
                />
              </Link>
              <Link href="/book-viewing">
                <ButtonColorful
                  label="Book a Viewing"
                  variant="gold"
                  className="px-8 h-12 text-sm"
                />
              </Link>
            </div>
          </div>
        }
      >
        {/* Property interior showcase image */}
        <div className="relative w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
            alt="Luxury estate interior — grand living room with panoramic views"
            fill
            className="object-cover object-center rounded-2xl"
            sizes="(max-width: 768px) 100vw, 1200px"
            priority={false}
          />

          {/* Overlay with property details */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Property info badge */}
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
            <div>
              <p
                className="text-white/80 text-xs uppercase tracking-widest mb-1"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Featured Listing
              </p>
              <h3
                className="text-white text-xl font-bold"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                The Beverly Crown Estate
              </h3>
              <p className="text-white/70 text-sm mt-0.5">
                Beverly Hills, CA · 18,200 sq ft
              </p>
            </div>
            <div className="text-right">
              <p
                className="text-2xl font-bold"
                style={{
                  background:
                    "linear-gradient(135deg, #C9A35A 0%, #F5E6B8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: '"Playfair Display", serif',
                }}
              >
                $38.5M
              </p>
              <Link
                href="/properties/beverly-crown-estate"
                className="inline-block mt-1 text-xs text-white/70 hover:text-white transition-colors"
              >
                View Details →
              </Link>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </div>
  );
}
