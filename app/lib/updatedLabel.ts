// Shared date label for /bots cards, detail pages and the directory footer.
// Dates in data/bots.json are YYYY-MM-DD calendar days, so format in UTC.

export const REINSTALL_NOTE =
  "Already added a bot? Templates don't auto-update. Re-open it with the button to get the latest version.";

export function formatBotDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function updatedLabel(isoDate: string): string {
  return `Updated ${formatBotDate(isoDate)}`;
}

export function latestBotDate(bots: { addedAt: string; updatedAt?: string }[]): string {
  return bots
    .map((b) => (b.updatedAt && b.updatedAt > b.addedAt ? b.updatedAt : b.addedAt))
    .sort()
    .at(-1)!;
}
