import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { searchSections } from "@/lib/data/sections";
import { getActBadgeColor } from "@/lib/utils";
import type { Section } from "@/lib/types";

export function SearchClient() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchSections(query.trim());
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch} className="relative mb-8">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search IPC and BNS sections..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 pl-11 pr-20 text-base"
        />
        <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2" size="sm">
          Search
        </Button>
      </form>

      {query.trim() && (
        <p className="text-sm text-muted-foreground mb-4">
          {results.length} result{results.length !== 1 ? "s" : ""} for &quot;{query}&quot;
        </p>
      )}

      <div className="space-y-3">
        {results.map(({ section, relevance, highlight }) => (
          <SearchResultCard
            key={section.id}
            section={section}
            relevance={relevance}
            highlight={highlight}
            query={query}
          />
        ))}
      </div>

      {query.trim() && results.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No sections found matching your query.</p>
          <p className="text-sm text-muted-foreground mt-1">Try searching by section number (e.g. 420) or keyword (e.g. theft).</p>
        </div>
      )}
    </div>
  );
}

function SearchResultCard({
  section,
  relevance,
  highlight,
  query,
}: {
  section: Section;
  relevance: string;
  highlight?: string;
  query: string;
}) {
  const actPrefix = section.act_id === "act-ipc" ? "ipc" : "bns";
  const actName = section.act_id === "act-ipc" ? "IPC" : "BNS";

  const relevanceLabel: Record<string, string> = {
    exact_number: "Exact match",
    exact_title: "Title match",
    title_match: "Title",
    keyword_match: "Keyword",
    text_match: "Text",
  };

  const highlightText = (text: string) => {
    if (!highlight || !query.trim()) return text;
    const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="bg-yellow-200 dark:bg-yellow-800 rounded px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <Link to={`/${actPrefix}/section/${section.section_number}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <Badge variant="outline" className={getActBadgeColor(actName)}>
                  {actName}
                </Badge>
                <span className="text-sm font-mono text-muted-foreground">
                  Section {section.section_number}
                </span>
                <Badge variant="secondary" className="text-xs">
                  {relevanceLabel[relevance] ?? relevance}
                </Badge>
              </div>
              <h3 className="font-semibold text-base leading-tight">
                {highlightText(section.title)}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {section.simplified_explanation?.slice(0, 150)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
