import { motion } from "framer-motion";

const skills = [
  { name: "HTML5", icon: "🟧", level: 98, cat: "Frontend" },
  { name: "CSS3", icon: "🎨", level: 96, cat: "Frontend" },
  { name: "JavaScript", icon: "✨", level: 95, cat: "Frontend" },
  { name: "TypeScript", icon: "🔷", level: 92, cat: "Frontend" },
  { name: "React.js", icon: "⚛️", level: 96, cat: "Frontend" },
  { name: "Next.js", icon: "▲", level: 93, cat: "Frontend" },
  { name: "Tailwind CSS", icon: "🌬️", level: 97, cat: "Frontend" },
  { name: "Redux", icon: "🟣", level: 88, cat: "Frontend" },
  { name: "Framer Motion", icon: "🎬", level: 94, cat: "Frontend" },
  { name: "Git", icon: "🌿", level: 90, cat: "Tools" },
  { name: "GitHub", icon: "🐙", level: 92, cat: "Tools" },
  { name: "Figma", icon: "🎯", level: 89, cat: "Tools" },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
            My toolbox
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
            The stack I use to{" "}
            <span className="text-gradient-emerald">ship every day</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A modern, opinionated toolset that scales from a landing page to a full SaaS product.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.5 }}
              className="group relative glass rounded-2xl p-5 shadow-soft hover:shadow-glow transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(circle_at_30%_20%,var(--emerald-bright)/0.2,transparent_60%)]" />
              <div className="relative flex items-center justify-between mb-4">
                <div className="h-11 w-11 grid place-items-center rounded-xl bg-white shadow-soft text-xl">
                  {s.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.cat}</span>
              </div>
              <div className="relative font-semibold">{s.name}</div>
              <div className="relative mt-3 h-1.5 rounded-full bg-black/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.04 + 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full gradient-emerald-bright rounded-full"
                />
              </div>
              <div className="relative mt-2 text-[11px] text-muted-foreground">{s.level}%</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
