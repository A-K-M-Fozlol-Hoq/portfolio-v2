import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-5 font-display text-6xl leading-none md:text-8xl">Page not found</h1>
        <p className="mx-auto mt-5 max-w-sm text-lg text-muted-foreground">
          This page doesn't exist, or it has moved.
        </p>
        <Link
          to="/"
          className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-[0.95rem] font-medium text-background transition-colors hover:bg-foreground/85"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
