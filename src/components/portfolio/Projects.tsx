import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import saas from "@/assets/dev-avatar.png";
import ecom from "@/assets/dev-avatar.png";
import ai from "@/assets/dev-avatar.png";
import crypto from "@/assets/dev-avatar.png";
import port from "@/assets/dev-avatar.png";
import social from "@/assets/dev-avatar.png";

const projects = [
  { title: "SaaS Dashboard UI", desc: "Analytics & billing console for B2B SaaS teams.", img: saas, tags: ["Next.js", "TypeScript", "Recharts"], featured: true },
  { title: "Modern E-commerce", desc: "Headless storefront with Stripe & instant search.", img: ecom, tags: ["React", "Tailwind", "Stripe"] },
  { title: "AI Landing Page", desc: "Cinematic landing for an AI startup launch.", img: ai, tags: ["Next.js", "Motion", "GSAP"] },
  { title: "Crypto Dashboard", desc: "Real-time portfolio with live charts.", img: crypto, tags: ["React", "WebSockets", "TS"] },
  { title: "Portfolio Website", desc: "Editorial-style designer portfolio.", img: port, tags: ["Next.js", "MDX", "Tailwind"] },
  { title: "Social Media App", desc: "Mobile-first social UI with feed & DMs.", img: social, tags: ["React Native", "Zustand"] },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-28 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              Selected work
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight max-w-2xl">
              Featured <span className="text-gradient-emerald">projects</span> crafted with care.
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--emerald-deep)] hover:gap-3 transition-all">
            See all projects <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className={`group relative rounded-3xl bg-white border border-black/5 shadow-card overflow-hidden hover:shadow-glow transition-all duration-500 hover:-translate-y-2 ${
                p.featured ? "md:col-span-2 lg:row-span-1" : ""
              }`}
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-4 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <a href="#" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold shadow-soft hover:gradient-emerald hover:text-white transition-colors">
                    <ExternalLink className="h-3.5 w-3.5" /> Live demo
                  </a>
                  <a href="#" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] text-white px-4 py-2 text-xs font-semibold shadow-soft">
                    <FaGithub className="h-3.5 w-3.5" /> Code
                  </a>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold tracking-tight">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[10px] font-semibold uppercase tracking-wider rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)] px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
