import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const items = [
  { name: "Sara Lin", role: "Product Lead · Northwind", quote: "Ayaan turned our messy Figma into the cleanest React codebase we've ever shipped. Pixel-perfect and stupidly fast." },
  { name: "Diego Marques", role: "Founder · Stackly", quote: "He single-handedly redesigned our SaaS dashboard. Conversion went up 38% in the first month. Worth every cent." },
  { name: "Ava Chen", role: "Design Director · Folk", quote: "The motion work is next level. Our landing felt like an Apple keynote — clients keep asking who built it." },
  { name: "Marcus Webb", role: "CTO · Loopline", quote: "Best frontend partner we've worked with. Communicates like a senior, ships like a startup." },
];

export function Testimonials() {
  return (
    <section className="relative py-10 px-4 overflow-hidden">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-emerald-scene noise-overlay rounded-[3rem] mx-4 -z-10 opacity-95" />

      <div className="mx-auto max-w-6xl">
        <div className="mt-4 text-4xl  sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight max-w-2xl">
          <span className="text-gradient-emerald">
            Kind words
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight max-w-2xl">
            Loved by founders & teams.
          </h2>

        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {items.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative glass rounded-3xl p-6 sm:p-8 shadow-card hover:-translate-y-1 transition-transform"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-[var(--emerald-bright)]/30" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-[var(--pink-accent)] text-[var(--pink-accent)]" />
                ))}
              </div>
              <p className="text-[15px] leading-relaxed text-foreground">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full gradient-emerald-bright grid place-items-center text-white font-bold shadow-glow">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
