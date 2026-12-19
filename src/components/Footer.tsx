import { Link } from "react-router-dom";
import Logo from "./Logo";
import T from "./Placeholder";
import { nav, site } from "@/content/site";

const Footer = () => (
  <footer className="border-t border-border/70">
    <div className="container mx-auto px-6 py-14">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">{site.description}</p>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Company</h3>
          <ul className="space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={`/${item.href}`} className="text-foreground/80 transition-colors hover:text-primary">{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Contact</h3>
          <ul className="space-y-3 text-sm text-foreground/80">
            <li>
              <a href={`mailto:${site.email.text}`} className="transition-colors hover:text-primary"><T value={site.email} /></a>
            </li>
            <li><T value={site.location} /></li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <Link to="/privacy" className="transition-colors hover:text-primary">Privacy</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
