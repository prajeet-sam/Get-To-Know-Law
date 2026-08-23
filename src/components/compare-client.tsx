import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getSections, getRelationshipBetweenSections } from "@/lib/data/sections";
import { getActBadgeColor, getRelationshipBadgeColor, getRelationshipLabel } from "@/lib/utils";

export function CompareClient() {
  const allSections = useMemo(() => getSections(), []);
  const ipcSections = useMemo(() => allSections.filter((s) => s.act_id === "act-ipc"), [allSections]);
  const bnsSections = useMemo(() => allSections.filter((s) => s.act_id === "act-bns"), [allSections]);

  const [selectedIpc, setSelectedIpc] = useState<string>("");
  const [selectedBns, setSelectedBns] = useState<string>("");

  const relationship = useMemo(() => {
    if (!selectedIpc || !selectedBns) return null;
    return getRelationshipBetweenSections(selectedIpc, selectedBns);
  }, [selectedIpc, selectedBns]);

  const ipcSection = useMemo(() => ipcSections.find((s) => s.id === selectedIpc), [ipcSections, selectedIpc]);
  const bnsSection = useMemo(() => bnsSections.find((s) => s.id === selectedBns), [bnsSections, selectedBns]);

  return (
    <div>
      <Tabs defaultValue="select" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="select">Select Sections</TabsTrigger>
          <TabsTrigger value="result">Comparison</TabsTrigger>
        </TabsList>

        <TabsContent value="select" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold mb-2 text-amber-700 dark:text-amber-400">IPC Section</h3>
              <select
                value={selectedIpc}
                onChange={(e) => setSelectedIpc(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              >
                <option value="">Select IPC section...</option>
                {ipcSections.map((s) => (
                  <option key={s.id} value={s.id}>
                    § {s.section_number} — {s.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2 text-emerald-700 dark:text-emerald-400">BNS Section</h3>
              <select
                value={selectedBns}
                onChange={(e) => setSelectedBns(e.target.value)}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              >
                <option value="">Select BNS section...</option>
                {bnsSections.map((s) => (
                  <option key={s.id} value={s.id}>
                    § {s.section_number} — {s.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {selectedIpc && selectedBns && (
            <Button asChild className="w-full">
              <a href="#result">View Comparison</a>
            </Button>
          )}
        </TabsContent>

        <TabsContent value="result">
          {!selectedIpc || !selectedBns ? (
            <div className="text-center py-12 text-muted-foreground">
              <ArrowLeftRight className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Select one IPC section and one BNS section to compare.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {relationship && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <ArrowLeftRight className="h-4 w-4" />
                      Relationship
                      <Badge className={getRelationshipBadgeColor(relationship.relationship_type)}>
                        {getRelationshipLabel(relationship.relationship_type)}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  {relationship.explanation && (
                    <CardContent>
                      <p className="text-sm">{relationship.explanation}</p>
                    </CardContent>
                  )}
                </Card>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                {ipcSection && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">
                        <Badge variant="outline" className={getActBadgeColor("IPC")}>IPC</Badge>
                        <span className="ml-2">§ {ipcSection.section_number}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <h4 className="font-medium">{ipcSection.title}</h4>
                      <p className="text-sm text-muted-foreground">{ipcSection.official_text}</p>
                      {ipcSection.punishment && (
                        <div>
                          <h5 className="text-xs font-semibold uppercase text-muted-foreground mb-1">Punishment</h5>
                          <p className="text-sm">{ipcSection.punishment}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
                {bnsSection && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">
                        <Badge variant="outline" className={getActBadgeColor("BNS")}>BNS</Badge>
                        <span className="ml-2">§ {bnsSection.section_number}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <h4 className="font-medium">{bnsSection.title}</h4>
                      <p className="text-sm text-muted-foreground">{bnsSection.official_text}</p>
                      {bnsSection.punishment && (
                        <div>
                          <h5 className="text-xs font-semibold uppercase text-muted-foreground mb-1">Punishment</h5>
                          <p className="text-sm">{bnsSection.punishment}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>

              {!relationship && (
                <Card>
                  <CardContent className="py-6 text-center text-muted-foreground">
                    <p>No formal relationship mapping found between these two sections.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
