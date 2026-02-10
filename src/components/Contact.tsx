import { Mail, Phone, MapPin, Send, Github, Linkedin, Facebook } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ScrollReveal, SlideInLeft, SlideInRight } from "./ScrollReveal";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "Thanks for reaching out. I'll get back to you soon!" });
    setFormData({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "akmfozlolhoq@gmail.com", href: "mailto:akmfozlolhoq@gmail.com" },
    { icon: Phone, label: "Phone", value: "+88 01758 600731", href: "tel:+8801758600731" },
    { icon: MapPin, label: "Location", value: "Dhaka, Bangladesh", href: null },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/A-K-M-Fozlol-Hoq" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/akmfozlolhoq/" },
    { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/fozlol.hoq.75/" },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-card/50">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-3">// CONTACT</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground max-w-xl mx-auto">Have a project in mind? I'm always open to new ideas.</p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <SlideInLeft>
            <div className="space-y-8">
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      {item.href ? <a href={item.href} className="text-foreground hover:text-primary transition-colors">{item.value}</a> : <p className="text-foreground">{item.value}</p>}
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-4">Find me on</p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg border border-border bg-card hover:border-primary/50 hover:text-primary transition-all" aria-label={social.label}>
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-4">Coding Profiles</p>
                <div className="flex flex-wrap gap-2">
                  {[{ name: "LeetCode", href: "https://leetcode.com/A_K_M_Fozlol_Hoq/" }, { name: "HackerRank", href: "https://hackerrank.com/haqueakmfazlul01" }, { name: "CodeForces", href: "https://codeforces.com/profile/A_K_M_Fozlol_Hoq" }].map((profile) => (
                    <a key={profile.name} href={profile.href} target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm rounded-lg border border-border bg-card hover:border-primary/50 hover:text-primary transition-all">{profile.name}</a>
                  ))}
                </div>
              </div>
            </div>
          </SlideInLeft>

          <SlideInRight>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-500">
                This contact form is temporarily unavailable. Please email me directly at{" "}
                <a
                  href="mailto:akmfozlolhoq@gmail.com"
                  className="font-medium underline underline-offset-4"
                >
                  akmfozlolhoq@gmail.com
                </a>
                .
              </div>
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <input type="text" id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} disabled className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground opacity-60 cursor-not-allowed" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <input type="email" id="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} disabled className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground opacity-60 cursor-not-allowed" placeholder="your@email.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea id="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} disabled rows={5} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground opacity-60 cursor-not-allowed resize-none" placeholder="Tell me about your project..." />
              </div>
              <div className="space-y-2">
                <Button
                  type="button"
                  variant="hero"
                  size="lg"
                  className="w-full cursor-not-allowed opacity-70"
                  disabled
                >
                  <Send size={18} />
                  Send Message (Temporarily Unavailable)
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  You can still reach me anytime at{" "}
                  <a
                    href="mailto:akmfozlolhoq@gmail.com"
                    className="font-medium underline underline-offset-4"
                  >
                    akmfozlolhoq@gmail.com
                  </a>
                  .
                </p>
              </div>
            </form>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
};

export default Contact;
