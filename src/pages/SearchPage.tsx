import { Helmet } from "react-helmet-async";
import { SearchClient } from "@/components/search-client";

export function SearchPage() {
  return (
    <>
      <Helmet>
        <title>Search — Get to Know Law</title>
        <meta name="description" content="Search IPC and BNS sections by number, title, or keyword." />
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Search</h1>
        <p className="text-muted-foreground mb-6">
          Search across all IPC and BNS sections by number, title, or keyword.
        </p>
        <SearchClient />
      </div>
    </>
  );
}
