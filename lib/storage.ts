import { ContentItem, ContentStatus } from "./types";

const STORAGE_KEY = "serveon_content_items";

export function loadItems(): ContentItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContentItem[]) : [];
  } catch {
    return [];
  }
}

function saveItems(items: ContentItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addItem(item: ContentItem): ContentItem[] {
  const items = [item, ...loadItems()];
  saveItems(items);
  return items;
}

export function updateItemStatus(id: string, status: ContentStatus): ContentItem[] {
  const items = loadItems().map((item) => (item.id === id ? { ...item, status } : item));
  saveItems(items);
  return items;
}
