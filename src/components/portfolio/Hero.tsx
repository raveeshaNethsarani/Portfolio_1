import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Code2, Star, Zap, Rocket } from "lucide-react";
import Avatar from "@/assets/dev-avatar.png";


export function Hero() {
  // Motion values for capturing mouse position
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Spring physics for smooth following
  const x = useSpring(mx, { stiffness: 80, damping: 18 });
  const y = useSpring(my, { stiffness: 80, damping: 18 });

  // Foreground elements follow mouse closely
  const tx = useTransform(x, (v) => v * 18);
  const ty = useTransform(y, (v) => v * 18);

  // Background elements move inversely
  const tx2 = useTransform(x, (v) => v * -28);
  const ty2 = useTransform(y, (v) => v * -28);

  // Fallback 3D avatar image url

  return (
    <section
      id="home"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative w-full pt-20 pb-12 px-4 md:px-8 max-w-[1700px]  mx-auto"
    >

      <div className="relative mx-auto w-full bg-emerald-scene noise-overlay rounded-[2.5rem] overflow-hidden shadow-glow">



        {/* Glass container wrapping the inner content */}
        <div className="relative z-10 m-3 sm:m-5 rounded-[2rem] bg-white/80 backdrop-blur-xl border border-white/70 shadow-card overflow-hidden">

          {/* Ambient blurred glow spheres */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[var(--emerald-bright)]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[var(--pink-accent)]/20 blur-3xl" />

          <div className="relative grid lg:grid-cols-[1.05fr_1fr] gap-8 p-6 sm:p-10 lg:p-14">

            {/* ================= LEFT COLUMN ================= */}
            <div className="relative z-20">
              {/* Availability Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold text-[var(--emerald-deep)] shadow-soft"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-[var(--emerald-bright)] animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald-mid)]" />
                </span>
                Available for freelance · 2026
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.04em] font-extrabold"
              >
                Passionate{" "}
                <span className="relative inline-block">
                  <span className="text-gradient-emerald">Full Stack</span>
                  <svg
                    viewBox="0 0 200 12"
                    className="absolute -bottom-2 left-0 w-full h-3 text-[var(--emerald-bright)]"
                  >
                    <path
                      d="M2 8 Q 50 1 100 6 T 198 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                Developer creating modern and user-friendly web{" "}
                <span className="italic font-light">solutions</span>.
              </motion.h1>

              {/* Subheadline description */}
              {/* <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-6 max-w-xl text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed"
              >
                I design and ship cinematic, performant interfaces with React, Next.js
                and a heavy dose of motion. From SaaS dashboards to landing pages that
                convert — built pixel-perfect, end to end.
              </motion.p> */}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full gradient-emerald text-white px-7 py-3.5 text-sm font-semibold shadow-glow hover:shadow-pink transition-all hover:-translate-y-0.5"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-black/10 px-7 py-3.5 text-sm font-semibold shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all"
                >
                  <Sparkles className="h-4 w-4 text-[var(--pink-accent)]" />
                  Hire Me
                </a>
              </motion.div>

              {/* Stats strip */}
              {/* <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-12 grid grid-cols-3 gap-4 max-w-md"
              >
                {[
                  { k: "5+", v: "Years" },
                  { k: "60+", v: "Projects" },
                  { k: "98%", v: "Happy clients" },
                ].map((s) => (
                  <div key={s.v} className="glass rounded-2xl p-4 shadow-soft">
                    <div className="text-2xl font-extrabold text-gradient-emerald">{s.k}</div>
                    <div className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)] mt-1">{s.v}</div>
                  </div>
                ))}
              </motion.div> */}

              {/* Parallax sticker decoration */}
              <motion.div
                style={{ x: tx2, y: ty2 }}
                className="absolute -left-4 top-48 hidden md:block"
              >
                <div className="rotate-[-12deg] rounded-2xl bg-[var(--pink-accent)] text-white px-4 py-2 text-xs font-bold shadow-pink">
                  ✦ Award winning UI
                </div>
              </motion.div>
            </div>

            {/* ================= RIGHT COLUMN ================= */}
            <div className="relative  flex items-center justify-center mt-12 lg:mt-0">
              {/* Central glow behind the avatar */}
              <div className="absolute inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_50%_45%,var(--emerald-bright)_0%,transparent_60%)] opacity-40 blur-2xl" />

              {/* Main Avatar Element */}
              {/* <motion.div
                style={{ x: tx, y: ty }}
                className="relative z-10 w-full h-full flex items-center justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 -z-10 m-8 rounded-full bg-[var(--emerald-soft)] blur-3xl opacity-50" />
                  <img
                    src={Avatar}
                    alt="3D developer avatar"
                    className="relative w-[280px] sm:w-[380px] lg:w-[500px] object-contain drop-shadow-[0_30px_40px_rgba(0,140,68,0.25)]"
                  />
                </div>
              </motion.div> */}

              {/* Main Avatar Element */}
              <motion.div
                style={{ x: tx, y: ty }}
                className="relative z-10 flex items-center justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 -z-10 m-8 rounded-full bg-[var(--emerald-soft)] blur-3xl opacity-50" />
                  <img
                    src={Avatar}
                    alt="3D developer avatar"
                    className="relative w-[200px]   object-contain drop-shadow-[0_30px_40px_rgba(0,140,68,0.25)]"
                  />
                </div>
              </motion.div>

              {/* Floating Card 1 - Tech Stack */}
              <motion.div
                style={{ x: tx2, y: ty2 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 lg:top-4 left-0 sm:left-6 glass rounded-2xl p-3 shadow-card flex items-center gap-3 w-52 sm:w-56 z-20"
              >
                <div className="h-10 w-10 grid place-items-center rounded-xl gradient-emerald-bright text-white shadow-glow flex-shrink-0">
                  <Code2 className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">Building</div>
                  <div className="text-sm font-semibold">React · Next.js</div>
                </div>
              </motion.div>

              {/* Floating Card 2 - Reviews */}
              {/* <motion.div
                style={{ x: tx, y: ty }}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-28 lg:top-32 right-0 sm:-right-4 glass rounded-2xl p-3 shadow-card w-48 z-20"
              >
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-[var(--pink-accent)] text-[var(--pink-accent)]" />
                  <span className="text-sm font-bold">4.9 / 5.0</span>
                </div>
                <div className="text-[11px] text-[var(--muted-foreground)] mt-1">From 48 reviews</div>
              </motion.div> */}

              {/* Floating Card 3 - Performance */}
              {/* <motion.div
                style={{ x: tx2, y: ty }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-16 lg:bottom-4 right-4 lg:right-6 glass rounded-2xl p-4 shadow-card w-56 sm:w-60 z-20"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-semibold">Performance</div>
                  <Zap className="h-3.5 w-3.5 text-[var(--emerald-mid)]" />
                </div>
                <div className="h-2 rounded-full bg-black/5 overflow-hidden">
                  <div className="h-full w-[96%] gradient-emerald-bright rounded-full" />
                </div>
                <div className="mt-1.5 text-[11px] text-[var(--muted-foreground)]">Lighthouse 96 / 100</div>
              </motion.div> */}

              {/* Floating Badge - Shipping */}
              {/* <motion.div
                style={{ x: tx, y: ty2 }}
                animate={{ rotate: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-28 lg:bottom-32 left-4 lg:left-2 z-20"
              >
                <div className="rounded-2xl bg-[var(--ink)] text-white px-3 py-2 text-xs font-semibold shadow-card flex items-center gap-2">
                  <Rocket className="h-3.5 w-3.5 text-[var(--emerald-bright)]" />
                  Shipping daily
                </div>
              </motion.div> */}

              {/* Bottom Tech Pills */}
              {/* <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2 flex-wrap justify-center w-full max-w-[90%] z-20">
                {["React", "Next.js", "TS", "Tailwind", "Motion"].map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.08 }}
                    className="rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-bold border border-black/5 shadow-soft text-[var(--ink)]"
                  >
                    {t}
                  </motion.span>
                ))}
              </div> */}
            </div>
          </div>

          {/* Marquee Footer Section */}
          <div className="relative border-t border-black/5 bg-white/60 py-4 overflow-hidden">
            <div className="flex gap-12 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex gap-12 items-center">
                  {["Awwwards", "Dribbble", "Behance", "ProductHunt", "CSSDesignAwards", "Lapa.ninja", "Godly"].map((b) => (
                    <span key={b} className="text-sm font-semibold tracking-wider text-foreground/40 uppercase">
                      ✦ {b}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}