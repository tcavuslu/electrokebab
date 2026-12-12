export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

/**
 * The site works without Sanity: if the env vars are missing (e.g. a fresh
 * Vercel deploy), the CMS-driven "Shows" list is simply hidden.
 */
export const isSanityConfigured =
  projectId !== "" && projectId !== "your_project_id_here";
