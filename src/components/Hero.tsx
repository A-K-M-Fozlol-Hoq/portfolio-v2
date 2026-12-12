import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { facts, profile, ventures } from "@/data/site";
import { EASE } from "./Reveal";

// Small helper: the same "fade in and rise" animation, started a little later each time.
// Giving each element a slightly bigger delay makes the hero appear in sequence.
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const socials = [
  { label: "LinkedIn", href: profile.links.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.links.github, icon: Github },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Decorative background: a dot pattern and a soft glow. Hidden from screen readers. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-dots absolute inset-0" />
        <div className="absolute -top-40 right-[-30%] size-[22rem] rounded-full bg-primary/15 blur-[100px] md:-top-48 md:right-[-12%] md:size-[40rem] md:blur-[130px]" />
      </div>

      <div className="container-page relative pb-16 pt-32 md:pb-20 md:pt-44">
        <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: who I am */}
          <div className="lg:col-span-7">
            <motion.p {...rise(0)} className="eyebrow inline-flex items-center gap-3">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Founder · CEO · Full-stack engineer
            </motion.p>

            <motion.h1
              {...rise(0.08)}
              className="mt-7 text-balance font-display text-[clamp(2.9rem,7.4vw,5.75rem)] leading-[0.98] tracking-[-0.02em]"
            >
              I run three software companies and{" "}
              <em className="text-primary">still write the code.</em>
            </motion.h1>

            <motion.p
              {...rise(0.16)}
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              I'm <span className="text-foreground">{profile.name}</span>, a full-stack engineer
              from Dhaka. I lead Edusprinta, Prooflet and DMWing, and I've been building
              AI-powered SaaS products since 2021.
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#ventures"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-[0.95rem] font-medium text-background transition-colors hover:bg-foreground/85"
              >
                See what I'm building
                <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-full border border-border px-6 text-[0.95rem] font-medium transition-colors hover:border-foreground/40 hover:bg-secondary"
              >
                Get in touch
              </a>

              <div className="ml-1 flex items-center gap-1">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: the three companies, each a link to the live product */}
          <motion.aside {...rise(0.3)} className="lg:col-span-5" aria-label="Companies I lead">
            <div className="rounded-3xl border border-border bg-card/70 p-2 shadow-[0_30px_80px_-40px_hsl(var(--foreground)/0.35)] backdrop-blur">
              <p className="eyebrow px-4 pb-2 pt-3">Currently leading</p>
              <ul>
                {ventures.map((venture) => (
                  <li key={venture.id} className={`tint-${venture.id}`}>
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-2xl px-4 py-4 transition-colors hover:bg-secondary"
                    >
                      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[hsl(var(--tint)/0.14)] font-display text-2xl leading-none text-[hsl(var(--tint))]">
                        {venture.name.charAt(0)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-medium">{venture.name}</span>
                        <span className="block truncate text-sm text-muted-foreground">
                          {venture.role} · {venture.domain}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>

        {/* Quick facts */}
        <motion.dl
          {...rise(0.42)}
          className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-border pt-10 md:mt-24 md:grid-cols-4"
        >
          {facts.map((fact) => (
            // The label (dt) comes first in the HTML because that is the correct order
            // for a description list. "order" only changes what you see: number on top.
            <div key={fact.label} className="flex flex-col">
              <dt className="order-2 mt-3 text-sm leading-snug text-muted-foreground">{fact.label}</dt>
              <dd className="order-1 font-display text-5xl leading-none md:text-6xl">{fact.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
