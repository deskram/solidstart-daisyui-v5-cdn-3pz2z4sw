const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const countFormatter = new Intl.NumberFormat("en-US");

export function formatPrice(value: number | null | undefined): string {
  return typeof value === "number" && Number.isFinite(value)
    ? priceFormatter.format(value)
    : "Price unavailable";
}

/**
 * The news table stores dates as d/m/yyyy (verified in the API response).
 * Invalid values return null instead of being guessed at.
 */
export function parseNewsDate(value: string | null | undefined): Date | null {
  if (!value) return null;

  const parts = value.split("/").map(Number);

  if (parts.length !== 3 || !parts.every(Number.isInteger)) return null;

  const [day, month, year] = parts;
  const date = new Date(Date.UTC(year, month - 1, day));

  const isRealDate =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;

  return isRealDate ? date : null;
}

export function formatNewsDate(value: string | null | undefined): string {
  const date = parseNewsDate(value);
  return date ? dateFormatter.format(date) : "Date unavailable";
}

export function isValidYear(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1888 &&
    value <= 2100
  );
}

export function formatCount(value: number | null | undefined): string {
  return typeof value === "number" && Number.isFinite(value)
    ? countFormatter.format(value)
    : "Unavailable";
}
