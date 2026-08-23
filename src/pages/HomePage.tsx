import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Scale, ArrowRight, BookOpen, Landmark } from "lucide-react";
import { HeroSearch } from "@/components/hero-search";
import { SectionGrid } from "@/components/section-grid";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getPopularSections, getCategories } from "@/lib/data/sections";

export function HomePage() {
  const popular = getPopularSections();
  const categories = getCategories();

  return (
    <>
      <Helmet>
        <title>Get to Know Law — Indian Criminal Law Reference</title>
        <meta name="description" content="Compare IPC and BNS sections side by side. Search, explore, and understand Indian criminal law." />
      </Helmet>

      <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Scale className="h-8 w-8 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Get to Know Law</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl mb-4">
            Indian Criminal Law
            <br />
            <span className="text-primary">Reference</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore and compare sections from the Indian Penal Code (IPC) and the
            Bharatiya Nyaya Sanhita (BNS) — with simplified explanations,
            practical examples, and side-by-side comparisons.
          </p>
          <HeroSearch />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-2 mb-12">
          <Link to="/ipc">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-amber-200 dark:border-amber-800">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="rounded-full bg-amber-100 dark:bg-amber-900/30 p-3">
                  <BookOpen className="h-6 w-6 text-amber-700 dark:text-amber-400" />
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold text-lg">Indian Penal Code</h2>
                  <p className="text-sm text-muted-foreground">506 sections · Enacted 1860 · Repealed 2024</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          <Link to="/bns">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-emerald-200 dark:border-emerald-800">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="rounded-full bg-emerald-100 dark:bg-emerald-900/30 p-3">
                  <Landmark className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold text-lg">Bharatiya Nyaya Sanhita</h2>
                  <p className="text-sm text-muted-foreground">361 sections · Enacted 2023 · Active since July 2024</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-1">Popular Sections</h2>
          <p className="text-muted-foreground text-sm">Most frequently referenced sections</p>
        </div>
        <SectionGrid sections={popular.slice(0, 12)} />

        <div className="mt-12 mb-6">
          <h2 className="text-2xl font-bold mb-1">Browse by Category</h2>
          <p className="text-muted-foreground text-sm">Explore offences by type</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/categories/${cat.slug}`}>
              <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <h3 className="font-medium text-sm">{cat.name}</h3>
                  {cat.description && (
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{cat.description}</p>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-xl border bg-muted/30 text-sm text-muted-foreground">
          <p className="font-medium text-foreground mb-1">Disclaimer</p>
          <p>
            This tool is for educational and reference purposes only. It is not legal advice.
            Always consult a qualified legal professional for legal matters.
            Refer to official sources at{" "}
            <a href="https://www.indiacode.nic.in" target="_blank" rel="noopener noreferrer" className="underline">
              indiacode.nic.in
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
