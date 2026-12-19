import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import T from "@/components/Placeholder";
import { site } from "@/content/site";

const Privacy = () => {
  useEffect(() => {
    document.title = `Privacy | ${site.name}`;
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="container mx-auto max-w-3xl px-6 pb-24 pt-32 md:pt-40">
        <Link to="/" className="text-sm text-muted-foreground hover:text-primary">← Back to home</Link>
        <h1 className="mt-6 text-4xl font-semibold md:text-5xl">Privacy notice</h1>
        <p className="mt-3 text-sm text-muted-foreground"><T value={{ text: "Draft for review. Last updated December 2026.", placeholder: true }} /></p>

        <div className="mt-10 space-y-8 leading-relaxed text-muted-foreground">
          <section>
            <h2 className="mb-3 text-xl font-medium text-foreground">What this site collects</h2>
            <p>This website does not use cookies, analytics or tracking scripts, and it has no forms. Our hosting provider keeps standard server logs, such as IP address and browser type, to run and secure the site.</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-medium text-foreground">If you email us</h2>
            <p>If you write to us, we use your name, email address and message only to reply and to keep a record of our conversation. We do not sell or share it for marketing.</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-medium text-foreground">Third parties</h2>
            <p>The site loads fonts from Google Fonts, which may receive your IP address when the page loads.</p>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-medium text-foreground">Contact</h2>
            <p>For any question about this notice, email <a className="text-primary hover:underline" href={`mailto:${site.email.text}`}><T value={site.email} /></a>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
