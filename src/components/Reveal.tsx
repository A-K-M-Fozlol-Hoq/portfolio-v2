import { motion } from "framer-motion";
import type { ReactNode } from "react";

// One shared easing curve keeps every animation on the site feeling the same.
// It starts quickly and settles gently, which reads as "smooth".
export const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the animation starts. */
  delay?: number;
}

/** Fades content in and lifts it slightly, the first time it scrolls into view. */
export const Reveal = ({ children, className, delay = 0 }: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/** Wrap a list in Stagger and each item in StaggerItem to reveal them one after another. */
export const Stagger = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
    }}
    className={className}
  >
    {children}
  </motion.div>
);
