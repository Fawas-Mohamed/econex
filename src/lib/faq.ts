import type { faqs } from "../data/content";

export function filterFaqItems(items: typeof faqs, category: string, search: string) {
  const query = search.trim().toLowerCase();
  return items.filter(
    (item) =>
      (category === "All questions" || item.category === category) &&
      `${item.q} ${item.a}`.toLowerCase().includes(query),
  );
}
