import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About — Get to Know Law</title>
        <meta name="description" content="About Get to Know Law — an educational platform for understanding Indian criminal law." />
      </Helmet>

      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">About</h1>

        <div className="prose prose-sm dark:prose-invert max-w-none space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-lg font-semibold">Get to Know Law</h2>
              <p className="text-sm text-muted-foreground">
                <strong>Get to Know Law</strong> is an educational and reference platform designed to help
                students, legal professionals, and curious citizens understand the Indian criminal law system.
              </p>
              <p className="text-sm text-muted-foreground">
                It provides a comprehensive comparison between the <strong>Indian Penal Code (IPC)</strong>,
                which governed India's criminal law from 1860 to 2024, and the <strong>Bharatiya Nyaya Sanhita
                (BNS)</strong>, which replaced the IPC effective July 1, 2024.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-lg font-semibold">Features</h2>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-4">
                <li>Browse all 506 IPC sections and 361 BNS sections</li>
                <li>Side-by-side comparison of IPC and BNS provisions</li>
                <li>Simplified explanations for complex legal language</li>
                <li>Practical examples for key sections</li>
                <li>Category-based browsing (crimes against persons, property, women, etc.)</li>
                <li>Full-text search across all sections and keywords</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-lg font-semibold">Disclaimer</h2>
              <p className="text-sm text-muted-foreground">
                This platform is for <strong>educational and reference purposes only</strong>. It does not
                constitute legal advice. The content is derived from publicly available legal texts and
                is simplified for better understanding. Always consult a qualified legal professional
                for legal matters.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
