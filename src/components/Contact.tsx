import { ArrowUpRight, Facebook, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/site";
import { Reveal } from "./Reveal";

const socials = [
  { label: "LinkedIn", href: profile.links.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.links.github, icon: Github },
  { label: "Facebook", href: profile.links.facebook, icon: Facebook },
];

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card px-7 py-14 md:px-16 md:py-20">
            {/* Decorative glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 -right-24 size-[32rem] rounded-full bg-primary/15 blur-[120px]"
            />

            <div className="relative">
              <p className="eyebrow flex items-center gap-3">
                <span className="text-primary">06</span>
                <span aria-hidden className="h-px w-8 bg-border" />
                Contact
              </p>

              <h2 className="mt-6 max-w-3xl text-balance font-display text-5xl leading-[1.02] tracking-[-0.01em] md:text-7xl">
                Building something? <em className="text-primary">Let's talk.</em>
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                I'm always glad to hear from other founders and builders, and from anyone who
                wants to collaborate. Email is the fastest way to reach me.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-6 text-[0.95rem] font-medium text-background transition-colors hover:bg-foreground/85"
                >
                  <Mail size={17} />
                  {profile.email}
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-[0.95rem] font-medium transition-colors hover:border-foreground/40 hover:bg-secondary"
                >
                  Connect on LinkedIn
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              <dl className="mt-14 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
                <div>
                  <dt className="eyebrow">Phone</dt>
                  <dd className="mt-2">
                    <a href={profile.phone.href} className="transition-colors hover:text-primary">
                      {profile.phone.label}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow">Location</dt>
                  <dd className="mt-2">{profile.location}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Elsewhere</dt>
                  <dd className="-ml-2.5 mt-1 flex gap-1">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        <social.icon size={18} />
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
