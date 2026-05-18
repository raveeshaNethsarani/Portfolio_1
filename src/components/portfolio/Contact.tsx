import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaDribbble } from "react-icons/fa6";

export function Contact() {
  return (
    <section id="contact" className="relative py-28 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block rounded-full bg-[var(--emerald-soft)] text-[var(--emerald-deep)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              Get in touch
            </span>
            <h2 className="mt-4 text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[0.95]">
              Let's build something{" "}
              <span className="text-gradient-emerald italic font-light">unforgettable</span>.
            </h2>
            <p className="mt-5 text-muted-foreground text-lg max-w-md">
              I'm currently taking on new projects for Q2 2026. Drop a line and let's chat.
            </p>

            <div className="mt-8 space-y-3">
              <a href="mailto:hello@ayaan.dev" className="glass rounded-2xl p-4 flex items-center gap-4 shadow-soft hover:shadow-card transition-shadow group">
                <div className="h-11 w-11 rounded-xl grid place-items-center gradient-emerald-bright text-white shadow-glow">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Email</div>
                  <div className="font-semibold">hello@ayaan.dev</div>
                </div>
              </a>
              <div className="glass rounded-2xl p-4 flex items-center gap-4 shadow-soft">
                <div className="h-11 w-11 rounded-xl grid place-items-center bg-[var(--pink-accent)] text-white shadow-pink">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Based in</div>
                  <div className="font-semibold">Remote · CET</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              {([FaGithub, FaLinkedinIn, FaXTwitter, FaDribbble] as const).map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="h-11 w-11 grid place-items-center rounded-2xl glass shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all">
                  <Icon className="h-4 w-4 text-[var(--emerald-deep)]" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={(e) => e.preventDefault()}
            className="relative rounded-3xl bg-white border border-black/5 p-6 sm:p-8 shadow-card"
          >
            <div className="absolute -top-3 -right-3 rounded-full bg-[var(--pink-accent)] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 shadow-pink">
              ⚡ Replies in 24h
            </div>
            <h3 className="text-2xl font-bold tracking-tight">Send a message</h3>
            <p className="text-sm text-muted-foreground mt-1">Tell me a bit about your project.</p>

            <div className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Your name" placeholder="Jane Doe" />
                <Field label="Email" placeholder="jane@studio.com" type="email" />
              </div>
              <Field label="Subject" placeholder="Project inquiry" />
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Message</label>
                <textarea
                  rows={5}
                  placeholder="Hey Ayaan! I'd love to work with you on…"
                  className="mt-2 w-full rounded-2xl bg-[var(--secondary)] border border-transparent focus:border-[var(--emerald-mid)] focus:bg-white px-4 py-3 text-sm outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full gradient-emerald text-white px-6 py-4 text-sm font-semibold shadow-glow hover:shadow-pink hover:-translate-y-0.5 transition-all"
              >
                Send message <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl bg-[var(--secondary)] border border-transparent focus:border-[var(--emerald-mid)] focus:bg-white px-4 py-3 text-sm outline-none transition-colors"
      />
    </div>
  );
}
