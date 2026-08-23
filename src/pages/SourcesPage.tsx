import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";

export function SourcesPage() {
  return (
    <>
      <Helmet>
        <title>Sources — Get to Know Law</title>
        <meta name="description" content="Official sources and references for Indian criminal law data used in this platform." />
      </Helmet>

      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Sources</h1>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-6 space-y-3">
              <h2 className="text-lg font-semibold">India Code</h2>
              <p className="text-sm text-muted-foreground">
                Official legislative database maintained by the Ministry of Law and Justice, Government of India.
              </p>
              <a
                href="https://www.indiacode.nic.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary underline"
              >
                indiacode.nic.in
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-3">
              <h2 className="text-lg font-semibold">Legislative Department</h2>
              <p className="text-sm text-muted-foreground">
                The Legislative Department of the Ministry of Law and Justice is responsible for the
                administration of the legislative activities of the Government of India.
              </p>
              <a
                href="https://legislative.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary underline"
              >
                legislative.gov.in
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-3">
              <h2 className="text-lg font-semibold">PRS Legislative Research</h2>
              <p className="text-sm text-muted-foreground">
               PRS Legislative Research is an independent research institute that tracks the functioning
                of the Indian Parliament.
              </p>
              <a
                href="https://prsindia.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary underline"
              >
                prsindia.org
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
