import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionGrid } from "@/components/section-grid";
import { getCategoryBySlug, getSectionsByCategory, getSectionsByCategoryAndAct } from "@/lib/data/sections";

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const category = useMemo(
    () => (slug ? getCategoryBySlug(slug) : undefined),
    [slug]
  );

  const allSections = useMemo(
    () => (category ? getSectionsByCategory(category.id) : []),
    [category]
  );

  const ipcSections = useMemo(
    () => (category ? getSectionsByCategoryAndAct(category.id, "act-ipc") : []),
    [category]
  );

  const bnsSections = useMemo(
    () => (category ? getSectionsByCategoryAndAct(category.id, "act-bns") : []),
    [category]
  );

  if (!category) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-2">Category not found</h1>
        <Button asChild variant="outline">
          <Link to="/categories">← Back to Categories</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{category.name} — Get to Know Law</title>
        <meta name="description" content={category.description ?? `${category.name} — Indian criminal law sections.`} />
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <Button asChild variant="ghost" size="sm" className="mb-4">
          <Link to="/categories"><ArrowLeft className="h-4 w-4 mr-1" /> Back to Categories</Link>
        </Button>

        <h1 className="text-3xl font-bold mb-1">{category.name}</h1>
        {category.description && (
          <p className="text-muted-foreground mb-6">{category.description}</p>
        )}

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All ({allSections.length})</TabsTrigger>
            <TabsTrigger value="ipc">IPC ({ipcSections.length})</TabsTrigger>
            <TabsTrigger value="bns">BNS ({bnsSections.length})</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-4">
            <SectionGrid sections={allSections} />
          </TabsContent>
          <TabsContent value="ipc" className="mt-4">
            <SectionGrid sections={ipcSections} actPrefix="ipc" />
          </TabsContent>
          <TabsContent value="bns" className="mt-4">
            <SectionGrid sections={bnsSections} actPrefix="bns" />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
