import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionGrid } from "@/components/section-grid";
import { getSectionsPaginated } from "@/lib/data/sections";

const PAGE_SIZE = 30;

export function BnsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));

  const { sections, totalPages, total } = useMemo(
    () => getSectionsPaginated("act-bns", currentPage, PAGE_SIZE),
    [currentPage]
  );

  const setPage = (p: number) => {
    setSearchParams(p === 1 ? {} : { page: String(p) });
  };

  return (
    <>
      <Helmet>
        <title>Bharatiya Nyaya Sanhita (BNS) Sections — Get to Know Law</title>
        <meta name="description" content="Browse all 361 sections of the Bharatiya Nyaya Sanhita (BNS) with simplified explanations." />
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Bharatiya Nyaya Sanhita (BNS)</h1>
          <p className="text-muted-foreground mt-1">
            {total} sections · Enacted 2023 · Active since July 2024
          </p>
        </div>

        <SectionGrid sections={sections} actPrefix="bns" />

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" /> Prev
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
