import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";
import { getCategories, getSectionsByCategory } from "@/lib/data/sections";

export function CategoriesPage() {
  const categories = getCategories();

  return (
    <>
      <Helmet>
        <title>Categories — Get to Know Law</title>
        <meta name="description" content="Browse Indian criminal law sections organized by category — crimes against persons, property, women, and more." />
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Categories</h1>
        <p className="text-muted-foreground mb-6">Browse sections organized by offence type</p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = getSectionsByCategory(cat.id).length;
            return (
              <Link key={cat.id} to={`/categories/${cat.slug}`}>
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-5">
                    <h2 className="font-semibold text-base mb-1">{cat.name}</h2>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{cat.description}</p>
                    <p className="text-xs font-medium text-primary">{count} sections</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
