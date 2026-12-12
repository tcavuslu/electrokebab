import { createClient } from "next-sanity";
import { apiVersion, dataset, isSanityConfigured, projectId } from "./env";

export const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;

/** Fetch from Sanity, or return the fallback when Sanity isn't configured / fails. */
export async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    return await client.fetch<T>(query);
  } catch (err) {
    console.error("[sanity] fetch failed:", err);
    return fallback;
  }
}
