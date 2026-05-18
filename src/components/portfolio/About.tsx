import { motion } from "framer-motion";
import { Coffee, Award, Briefcase, Users } from "lucide-react";

const stats = [
  { icon: Briefcase, k: "60+", v: "Projects shipped" },
  { icon: Users, k: "40+", v: "Happy clients" },
  { icon: Award, k: "12", v: "Design awards" },
  { icon: Coffee, k: "∞", v: "Cups of coffee" },
];

export function About() {
  return (
    <section id="about" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 rounded-[2.5rem] gradient-emerald shadow-glow" />
            <div className="absolute inset-3 rounded-[2.2rem] bg-white/10 backdrop-blur-sm border border-white/30" />
            {/* code window */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] glass rounded-2xl shadow-card p-4 font-mono text-xs">
              <div className="flex gap-1.5 mb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--pink-accent)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--emerald-bright)]" />
              </div>
              <div className="space-y-1 leading-relaxed">
                <div><span className="text-[var(--pink-accent)]">const</span> <span className="text-[var(--emerald-deep)]">dev</span> = {`{`}</div>
                <div className="pl-4">name: <span className="text-emerald-700">'Ayaan'</span>,</div>
                <div className="pl-4">role: <span className="text-emerald-700">'Frontend Engineer'</span>,</div>
                <div className="pl-4">stack: [<span className="text-emerald-700">'React'</span>, <span className="text-emerald-700">'Next'</span>],</div>
                <div className="pl-4">loves: <span className="text-[var(--pink-accent)]">'motion + glass'</span></div>
                <div>{`}`}</div>
              </div>
            </div>
            {/* floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -top-4 -right-4 glass-emerald rounded-2xl p-3 shadow-card w-40"
            >
              <div className="text-[10px] uppercase tracking-widest text-[var(--emerald-deep)] font-bold">Currently</div>
              <div className="text-sm font-semibold mt-1">Building dashboards ✦</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -bottom-4 -left-6 glass rounded-2xl p-3 shadow-card w-44"
            >
              <div className="flex -space-x-2 mb-2">
                {[1,2,3].map(i => <div key={i} className="h-7 w-7 rounded-full gradient-emerald-bright border-2 border-white" />)}
              </div>
              <div className="text-[11px] text-muted-foreground">+40 happy clients</div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
            About me
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.05]">
            I turn ideas into <span className="text-gradient-emerald">interfaces</span> people remember.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Hi, I'm Ayaan — a frontend engineer obsessed with the small details that
            make a product feel alive. For the last five years I've partnered with
            startups and design studios to ship polished, accessible and ridiculously
            fast web experiences.
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            When I'm not in VS Code, you'll find me sketching UI in Figma, exploring
            motion principles, or hunting for the perfect espresso.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.v} className="glass rounded-2xl p-4 shadow-soft tilt-hover">
                <s.icon className="h-5 w-5 text-[var(--emerald-mid)]" />
                <div className="mt-3 text-3xl font-extrabold text-gradient-emerald">{s.k}</div>
                <div className="text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
