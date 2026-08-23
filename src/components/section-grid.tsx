import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getActBadgeColor } from "@/lib/utils";
import type { Section } from "@/lib/types";

interface SectionGridProps {
  sections: Section[];
  actPrefix?: "ipc" | "bns";
}

export function SectionGrid({ sections, actPrefix }: SectionGridProps) {
  if (sections.length === 0) {
    return <p className="text-center text-muted-foreground py-8">No sections found.</p>;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {sections.map((section) => {
        const prefix = actPrefix ?? (section.act_id === "act-ipc" ? "ipc" : "bns");
        const actName = prefix === "ipc" ? "IPC" : "BNS";
        return (
          <Link
            key={section.id}
            to={`/${prefix}/section/${section.section_number}`}
          >
            <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className={getActBadgeColor(actName)}>
                    {actName}
                  </Badge>
                  <span className="text-xs font-mono text-muted-foreground">
                    § {section.section_number}
                  </span>
                </div>
                <h3 className="font-medium text-sm leading-snug line-clamp-2">
                  {section.title}
                </h3>
                {section.simplified_explanation && (
                  <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                    {section.simplified_explanation.slice(0, 100)}
                  </p>
                )}
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
