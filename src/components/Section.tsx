import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Section = ({ id, children, className }: { id?: string; children: ReactNode; className?: string }) => (
  <section id={id} className={cn("relative py-20 md:py-28", className)}>
    <div className="container mx-auto px-6">{children}</div>
  </section>
);

export const Eyebrow = ({ index, children }: { index: string; children: ReactNode }) => (
  <div className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-primary">
    <span className="text-muted-foreground">{index}</span>
    <span className="h-px w-8 bg-primary/50" />
    {children}
  </div>
);

export const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);
