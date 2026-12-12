"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

const configured = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

export default function StudioPage() {
  if (!configured) {
    return (
      <main style={{ padding: "4rem 1.5rem", maxWidth: 640, margin: "0 auto", fontFamily: "system-ui" }}>
        <h1>Sanity Studio isn&apos;t connected yet</h1>
        <p>
          Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code> to{" "}
          <code>.env.local</code> (locally) or the Vercel project settings, then redeploy. See <code>steps.md</code>.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
