import type { Metadata } from "next";
import AgentTeam from "@/components/sections/AgentTeam";
import { AGENTS } from "@/lib/data/properties";

export const metadata: Metadata = {
  title: "Our Agents",
  description:
    "Meet the Prestige Estates advisory team — the most accomplished luxury property specialists in the world.",
};

export default function AgentsPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] pt-24">
      <section className="py-20 text-center border-b border-[#6366F1]/10">
        <p className="label-accent mb-4">The Team</p>
        <h1
          className="text-5xl md:text-6xl font-bold text-white mb-6"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Our Advisors
        </h1>
        <p className="text-[#94A3B8] max-w-2xl mx-auto text-lg">
          Each advisor brings decades of expertise, an unrivalled professional
          network, and a commitment to absolute discretion.
        </p>
      </section>
      <AgentTeam agents={AGENTS} />
    </div>
  );
}
