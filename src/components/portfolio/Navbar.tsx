import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import {FaGithub , FaLinkedinIn , FaXTwitter} from 'react-icons/fa6'
const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1200px,calc(100%-2rem))]"
    >
      <div
        className={`glass rounded-full px-4 sm:px-6 py-3 flex items-center justify-between transition-shadow duration-500 ${
          scrolled ? "shadow-card" : "shadow-soft"
        }`}
      >
        <a href="#home" className="flex items-center gap-2 group">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-2xl gradient-emerald-bright text-white font-bold shadow-glow">
            R
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[var(--pink-accent)] ring-2 ring-white" />
          </span>
          <span className="font-semibold tracking-tight text-[15px]">
            raveesha<span className="text-gradient-emerald">.dev</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors group"
            >
              {l.label}
              <span className="absolute left-4 right-4 -bottom-0.5 h-0.5 rounded-full bg-[var(--emerald-mid)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {[FaGithub, FaLinkedinIn, FaXTwitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="social"
              className="h-9 w-9 grid place-items-center rounded-full bg-white/60 hover:bg-white border border-black/5 text-foreground/80 hover:text-[var(--emerald-deep)] hover:-translate-y-0.5 transition-all shadow-soft"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 inline-flex items-center gap-2 rounded-full gradient-emerald text-white px-5 py-2.5 text-sm font-semibold shadow-glow hover:shadow-pink transition-shadow"
          >
            Let's talk
          </a>
        </div>

        <button
          className="lg:hidden h-10 w-10 grid place-items-center rounded-full bg-white/80 border border-black/5"
          onClick={() => setOpen(!open)}
          aria-label="menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden glass mt-2 rounded-3xl p-4 shadow-card"
        >
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl hover:bg-[var(--emerald-soft)] text-sm font-medium"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 text-center rounded-full gradient-emerald text-white px-5 py-3 text-sm font-semibold shadow-glow"
            >
              Let's talk
            </a>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
