import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — Not Found | Get to Know Law</title>
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-20 text-center">
        <h1 className="text-6xl font-bold mb-4 text-muted-foreground">404</h1>
        <p className="text-lg text-muted-foreground mb-6">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button asChild>
          <Link to="/">Go Home</Link>
        </Button>
      </div>
    </>
  );
}
