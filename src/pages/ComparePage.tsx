import { Helmet } from "react-helmet-async";
import { CompareClient } from "@/components/compare-client";

export function ComparePage() {
  return (
    <>
      <Helmet>
        <title>Compare IPC & BNS — Get to Know Law</title>
        <meta name="description" content="Compare IPC and BNS sections side by side to understand changes between the old and new criminal law codes." />
      </Helmet>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">Compare IPC & BNS</h1>
        <p className="text-muted-foreground mb-6">
          Select one IPC section and one BNS section to see their relationship and compare their provisions.
        </p>
        <CompareClient />
      </div>
    </>
  );
}
