import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="grid min-h-screen place-items-center bg-background px-6 text-center text-foreground">
    <div>
      <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">404</p>
      <h1 className="mt-4 text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted-foreground">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full border border-border px-6 py-3 text-sm hover:border-primary/50 hover:text-primary">
        Back to home
      </Link>
    </div>
  </div>
);

export default NotFound;
