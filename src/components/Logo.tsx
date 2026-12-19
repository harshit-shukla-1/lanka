import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <a href="/" className={cn("flex items-center gap-3 group", className)} aria-label="Lanka Incorporated home">
    <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-secondary" />
      <path d="M20 14h8v28h18v8H20z" className="fill-primary" />
      <path d="M36 14h8v8h-8z" className="fill-primary opacity-55 transition-opacity group-hover:opacity-100" />
    </svg>
    <span className="font-display text-[15px] font-semibold tracking-[0.18em] uppercase">
      Lanka <span className="text-muted-foreground font-medium">Incorporated</span>
    </span>
  </a>
);

export default Logo;
