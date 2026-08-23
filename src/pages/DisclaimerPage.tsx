import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";

export function DisclaimerPage() {
  return (
    <>
      <Helmet>
        <title>Disclaimer — Get to Know Law</title>
        <meta name="description" content="Legal disclaimer for Get to Know Law platform." />
      </Helmet>

      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Disclaimer</h1>

        <Card>
          <CardContent className="p-6 space-y-4">
            <p className="text-sm text-muted-foreground">
              The information provided on <strong>Get to Know Law</strong> is for general informational
              and educational purposes only. It is not intended to be a substitute for professional
              legal advice, diagnosis, or treatment.
            </p>
            <p className="text-sm text-muted-foreground">
              Always seek the advice of a qualified legal professional with any questions you may have
              regarding a legal matter. Never disregard professional legal advice or delay in seeking
              it because of something you have read on this platform.
            </p>
            <p className="text-sm text-muted-foreground">
              The content on this platform is derived from publicly available legal texts including
              the Indian Penal Code, 1860 and the Bharatiya Nyaya Sanhita, 2023. While we strive
              to keep the information accurate and up to date, we make no representations or warranties
              of any kind about the completeness, accuracy, reliability, or availability of the
              information contained on this platform.
            </p>
            <p className="text-sm text-muted-foreground">
              The simplified explanations and examples provided are for educational purposes and may
              not capture the full legal nuances of each provision. For the official and authoritative
              text, please refer to{" "}
              <a href="https://www.indiacode.nic.in" target="_blank" rel="noopener noreferrer" className="underline text-primary">
                indiacode.nic.in
              </a>.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
