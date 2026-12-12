/**
 * Read-only access to the course Supabase REST API.
 *
 * These are the publishable API key and public endpoint supplied with the
 * assignment. No service-role credentials belong in this client.
 */
const API_BASE = "https://apiqsasmstiryuwcyemk.supabase.co/rest/v1";
const API_KEY = "sb_publishable_7hlyHenDUcmecwApd4hjFg_E3UhudBj";

export const MAX_LIMIT = 50;

type Table = "car" | "food" | "news" | "movie";

export interface CarRecord {
  id: string;
  name: string | null;
  content: string | null;
  additional: string | null;
  image: string | null;
  wr: string | null;
}

export interface FoodRecord {
  id: number;
  name: string | null;
  company: string | null;
  link: string | null;
  price: number | null;
  image: string | null;
}

export interface NewsRecord {
  id: number;
  date: string | null;
  title: string | null;
  brief: string | null;
  image: string | null;
  url: string | null;
  publisher: string | null;
}

export interface MovieRecord {
  id: string;
  url: string | null;
  title: string | null;
  type: string | null;
  description: string | null;
  image: string | null;
  contentAge: string | null;
  year: number | null;
  language: string | null;
  budget: number | null;
  gross: number | null;
  minutes: number | null;
  rating: number | null;
  votes: number | null;
}

interface PageQuery {
  offset: number;
  limit: number;
}

/**
 * Fetch one page of a table. Pagination and ordering are always applied by
 * the REST API; the browser never downloads the full table.
 */
export async function fetchRows<T>(
  table: Table,
  { offset, limit }: PageQuery,
): Promise<T[]> {
  const search = new URLSearchParams({
    select: "*",
    order: "id.asc",
    offset: String(offset),
    limit: String(limit),
  });

  let response: Response;

  try {
    response = await fetch(`${API_BASE}/${table}?${search.toString()}`, {
      headers: {
        apikey: API_KEY,
        Accept: "application/json",
      },
    });
  } catch {
    throw new Error(
      "The data service could not be reached. Check your connection and try again.",
    );
  }

  if (!response.ok) {
    throw new Error(
      `The data service responded with status ${response.status}. Please try again.`,
    );
  }

  let data: unknown;

  try {
    data = await response.json();
  } catch {
    throw new Error("The data service returned a response that could not be read.");
  }

  if (
    !Array.isArray(data) ||
    data.some((row) => typeof row !== "object" || row === null)
  ) {
    throw new Error("The data service returned an unexpected response.");
  }

  return data as T[];
}

export function errorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "The data could not be loaded. Please try again.";
}
