import { FaGithub, FaLinkedinIn, FaXTwitter, FaDribbble } from "react-icons/fa6";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="px-4 pb-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-[var(--ink)] text-white overflow-hidden noise-overlay shadow-glow">
        <div className="p-8 sm:p-12 grid md:grid-cols-[1.2fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-2xl gradient-emerald-bright text-white font-bold shadow-glow">A</span>
              <span className="font-semibold tracking-tight text-lg">ayaan<span className="text-[var(--emerald-bright)]">.dev</span></span>
            </div>
            <p className="mt-5 text-sm text-white/60 max-w-sm leading-relaxed">
              Creative frontend developer crafting cinematic web experiences for ambitious teams.
            </p>
            <div className="mt-6 flex gap-2">
              {[FaGithub, FaLinkedinIn, FaXTwitter, FaDribbble].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="h-10 w-10 grid place-items-center rounded-full bg-white/5 border border-white/10 hover:bg-[var(--emerald-bright)] hover:text-[var(--ink)] hover:-translate-y-1 transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-white/40 font-bold mb-4">Navigate</div>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/80 hover:text-[var(--emerald-bright)] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-white/40 font-bold mb-4">Get in touch</div>
            <a href="mailto:hello@ayaan.dev" className="block text-lg font-semibold hover:text-[var(--emerald-bright)] transition-colors">hello@ayaan.dev</a>
            <p className="mt-3 text-sm text-white/60">Available worldwide · Remote first</p>
          </div>
        </div>

        <div className="border-t border-white/10 px-8 sm:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© 2026 ayaan.dev — Crafted with care & espresso.</span>
          <span>Built with React · Next.js · Tailwind · Motion</span>
        </div>
      </div>
    </footer>
  );
}
