import { motion } from "framer-motion";
import { Code2, Smartphone, Palette, Globe, Atom, Gauge } from "lucide-react";

const services = [
  { icon: Code2, title: "Frontend Development", desc: "Production-grade React / Next.js apps with a focus on DX and performance." },
  { icon: Smartphone, title: "Responsive Web Design", desc: "Pixel-perfect layouts that adapt beautifully across every device." },
  { icon: Palette, title: "UI Implementation", desc: "From Figma to code with motion, micro-interactions and accessibility baked in." },
  { icon: Globe, title: "Landing Page Development", desc: "High-converting landing pages built to launch fast and rank well." },
  { icon: Atom, title: "React Development", desc: "Scalable component systems, design tokens and state management done right." },
  { icon: Gauge, title: "Website Optimization", desc: "Core Web Vitals, SEO, and performance audits to keep your site lightning fast." },
];

export function Services() {
  return (
    <section id="services" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
            Services
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-[-0.03em]">
            How I can <span className="text-gradient-emerald">help you</span> ship.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              whileHover={{ rotate: -1, y: -6 }}
              className="group relative rounded-3xl bg-white border border-black/5 p-7 shadow-card overflow-hidden hover:shadow-glow transition-shadow duration-500"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--emerald-bright)]/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="h-14 w-14 rounded-2xl grid place-items-center gradient-emerald-bright text-white shadow-glow group-hover:rotate-6 transition-transform">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <div className="mt-5 inline-flex items-center text-xs font-semibold text-[var(--emerald-deep)] opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more →
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
