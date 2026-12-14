import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import { useEffect, useState } from "react";

export const FAVORITES_STORAGE_KEY = "font-favorites";
export const FAVORITES_COOKIE_KEY = "font-favorites";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function parseFavorites(value: string | undefined) {
  if (!value) {
    return [];
  }

  return value
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
}

function readStoredFavorites() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];

    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

function readCookieFavorites() {
  if (typeof document === "undefined") {
    return [];
  }

  const prefix = `${FAVORITES_COOKIE_KEY}=`;
  const entry = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(prefix));

  if (!entry) {
    return [];
  }

  try {
    return parseFavorites(decodeURIComponent(entry.slice(prefix.length)));
  } catch {
    return [];
  }
}

export const readRequestFavorites = createIsomorphicFn()
  .server(() => parseFavorites(getCookie(FAVORITES_COOKIE_KEY)))
  .client(readCookieFavorites);

function persistFavorites(favorites: string[]) {
  try {
    window.localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(favorites)
    );
  } catch {
    // Storage can be unavailable, favorites still work for this session.
  }

  try {
    // biome-ignore lint/suspicious/noDocumentCookie: the cookie mirrors localStorage so the server can render favorites on the first paint.
    document.cookie = `${FAVORITES_COOKIE_KEY}=${encodeURIComponent(
      favorites.join(",")
    )}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax`;
  } catch {
    // Cookies can be disabled, local storage still keeps the favorites.
  }
}

function sameFavorites(first: string[], second: string[]) {
  return (
    first.length === second.length &&
    first.every((id, index) => id === second[index])
  );
}

export function useFavorites(initialFavorites: string[] = []) {
  const [favorites, setFavorites] = useState(initialFavorites);

  useEffect(() => {
    const stored = readStoredFavorites();

    if (sameFavorites(stored, favorites)) {
      return;
    }

    setFavorites(stored);
    persistFavorites(stored);
  }, [favorites]);

  function toggleFavorite(id: string) {
    setFavorites((current) => {
      const next = current.includes(id)
        ? current.filter((favorite) => favorite !== id)
        : [id, ...current];

      persistFavorites(next);

      return next;
    });
  }

  return { favorites, toggleFavorite };
}
