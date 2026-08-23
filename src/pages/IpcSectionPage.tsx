import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getSectionByActAndNumber, getExamplesForSection, getRelationshipsForSection } from "@/lib/data/sections";
import { getActBadgeColor, getRelationshipBadgeColor, getRelationshipLabel, truncate } from "@/lib/utils";
import { Link as RouterLink } from "react-router-dom";

export function IpcSectionPage() {
  const { number } = useParams<{ number: string }>();

  const section = useMemo(
    () => (number ? getSectionByActAndNumber("IPC", number) : undefined),
    [number]
  );

  const examples = useMemo(
    () => (section ? getExamplesForSection(section.id) : []),
    [section]
  );

  const relationships = useMemo(
    () => (section ? getRelationshipsForSection(section.id) : []),
    [section]
  );

  if (!section) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">Section not found</h1>
        <p className="text-muted-foreground mb-4">
          IPC Section {number} does not exist or is not available.
        </p>
        <Button asChild variant="outline">
          <Link to="/ipc">← Back to IPC</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>IPC Section {section.section_number} — {truncate(section.title, 50)} | Get to Know Law</title>
        <meta name="description" content={truncate(section.simplified_explanation ?? section.title, 160)} />
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 py-8">
        <Button asChild variant="ghost" size="sm" className="mb-4">
          <Link to="/ipc"><ArrowLeft className="h-4 w-4 mr-1" /> Back to IPC</Link>
        </Button>

        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <Badge variant="outline" className={getActBadgeColor("IPC")}>IPC</Badge>
          <Badge variant={section.status === "active" ? "default" : "secondary"}>{section.status}</Badge>
        </div>
        <h1 className="text-3xl font-bold mb-1">Section {section.section_number}</h1>
        <h2 className="text-xl text-muted-foreground mb-6">{section.title}</h2>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Official Text</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed whitespace-pre-line">{section.official_text}</p>
          </CardContent>
        </Card>

        {section.simplified_explanation && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-base">Simplified Explanation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{section.simplified_explanation}</p>
            </CardContent>
          </Card>
        )}

        {section.punishment && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-base">Punishment</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{section.punishment}</p>
            </CardContent>
          </Card>
        )}

        {section.keywords.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold mb-2">Keywords</h3>
            <div className="flex flex-wrap gap-1.5">
              {section.keywords.map((kw) => (
                <Badge key={kw} variant="secondary" className="text-xs">{kw}</Badge>
              ))}
            </div>
          </div>
        )}

        {examples.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-base">Examples</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {examples.map((ex) => (
                <div key={ex.id} className="border rounded-lg p-3">
                  <h4 className="font-medium text-sm mb-1">{ex.title}</h4>
                  <p className="text-sm text-muted-foreground mb-1"><strong>Scenario:</strong> {ex.scenario}</p>
                  <p className="text-sm"><strong>Explanation:</strong> {ex.explanation}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {relationships.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-base">IPC ↔ BNS Relationships</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {relationships.map((rel) => {
                const otherSection = rel.source_section_id === section.id ? rel.target_section : rel.source_section;
                const otherPrefix = otherSection?.act_id === "act-bns" ? "bns" : "ipc";
                return (
                  <div key={rel.id} className="flex items-start gap-3 border rounded-lg p-3">
                    <Badge className={getRelationshipBadgeColor(rel.relationship_type)}>
                      {getRelationshipLabel(rel.relationship_type)}
                    </Badge>
                    <div className="flex-1">
                      {otherSection && (
                        <RouterLink
                          to={`/${otherPrefix}/section/${otherSection.section_number}`}
                          className="font-medium text-sm hover:underline"
                        >
                          {otherSection.act_id === "act-bns" ? "BNS" : "IPC"} § {otherSection.section_number} — {otherSection.title}
                        </RouterLink>
                      )}
                      {rel.explanation && (
                        <p className="text-xs text-muted-foreground mt-1">{rel.explanation}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}

        <Separator className="my-6" />

        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <a
              href="https://www.indiacode.nic.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 mr-1" /> Official Source
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/compare">Compare with BNS</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
