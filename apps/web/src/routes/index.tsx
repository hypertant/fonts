import {
  Input,
  Label,
  Pagination,
  Slider,
  ToggleButton,
  ToggleButtonGroup
} from "@heroui/react";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { FontCard } from "#/components/font-card";
import { SiteHeader } from "#/components/site-header";
import { COMPANY } from "#/lib/config";
import { readRequestFavorites, useFavorites } from "#/lib/favorites";
import { FONT_STYLE_ORDER, FONTS, fontStyleLabel } from "#/lib/fonts";

export const DEFAULT_PREVIEW =
  "သီဟိုဠ်မှ ဉာဏ်ကြီးရှင်သည် အာယုဝဍ္ဎနဆေးညွှန်းစာကို ဇလွန်ဈေးဘေး ဗာဒံပင်ထက် အဓိဋ္ဌာန်လျက် ဂဃနဏဖတ်ခဲ့သည်။";

const PAGE_SIZE = 15;

const STYLE_OPTIONS = Array.from(
  new Set(FONTS.map((font) => font.category))
).sort((a, b) => {
  const aIndex = FONT_STYLE_ORDER.indexOf(
    a as (typeof FONT_STYLE_ORDER)[number]
  );
  const bIndex = FONT_STYLE_ORDER.indexOf(
    b as (typeof FONT_STYLE_ORDER)[number]
  );
  const aRank = aIndex === -1 ? FONT_STYLE_ORDER.length : aIndex;
  const bRank = bIndex === -1 ? FONT_STYLE_ORDER.length : bIndex;

  return aRank - bRank || a.localeCompare(b);
});

const STYLE_VALUES = new Set(STYLE_OPTIONS);

interface HomeSearch {
  page?: number;
  style?: string;
}

function parsePage(value: unknown) {
  const page = typeof value === "string" ? Number(value) : value;

  return typeof page === "number" && Number.isInteger(page) && page > 0
    ? page
    : undefined;
}

function parseStyle(value: unknown) {
  return typeof value === "string" && STYLE_VALUES.has(value)
    ? value
    : undefined;
}

function pageSearch(search: HomeSearch, page: number): HomeSearch {
  return { ...search, page: page > 1 ? page : undefined };
}

function styleSearch(
  search: HomeSearch,
  style: string | undefined
): HomeSearch {
  return { ...search, style, page: undefined };
}

function getPageItems(page: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const items: (number | "start-ellipsis" | "end-ellipsis")[] = [1];

  if (page > 3) {
    items.push("start-ellipsis");
  }

  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);

  for (let index = start; index <= end; index++) {
    items.push(index);
  }

  if (page < totalPages - 2) {
    items.push("end-ellipsis");
  }

  items.push(totalPages);

  return items;
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const page = parsePage(search.page);
    const style = parseStyle(search.style);

    return {
      ...(style === undefined ? {} : { style }),
      ...(page === undefined ? {} : { page })
    };
  },
  loader: () => ({ favorites: readRequestFavorites() }),
  component: Home
});

function Home() {
  const { favorites: initialFavorites } = Route.useLoaderData();
  const { page: searchPage, style: searchStyle } = Route.useSearch();
  const page = parsePage(searchPage) ?? 1;
  const activeStyle = parseStyle(searchStyle);
  const navigate = Route.useNavigate();
  const [preview, setPreview] = useState(DEFAULT_PREVIEW);
  const [fontSize, setFontSize] = useState(16);
  const [lineHeight, setLineHeight] = useState(1.8);
  const [search, setSearch] = useState("");
  const { favorites, toggleFavorite } = useFavorites(initialFavorites);
  const listRef = useRef<HTMLElement>(null);
  const previewText = preview.trim() ? preview : DEFAULT_PREVIEW;
  const query = search.trim().toLowerCase();
  const matchingFonts = FONTS.filter((font) => {
    const matchesQuery = !query || font.name.toLowerCase().includes(query);
    const matchesStyle = !activeStyle || font.category === activeStyle;

    return matchesQuery && matchesStyle;
  });
  const visibleFavorites = favorites.flatMap((id) => {
    const font = matchingFonts.find((candidate) => candidate.id === id);

    return font ? [font] : [];
  });
  const visibleFonts = matchingFonts.filter(
    (font) => !favorites.includes(font.id)
  );
  const totalPages = Math.max(1, Math.ceil(visibleFonts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageFonts = visibleFonts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
  const lastPage = useRef(currentPage);

  useEffect(() => {
    if (
      page === currentPage &&
      (searchPage === undefined || searchPage === page)
    ) {
      return;
    }

    void navigate({
      search: (prev) => pageSearch(prev, currentPage),
      replace: true
    });
  }, [page, searchPage, currentPage, navigate]);

  useEffect(() => {
    if (lastPage.current === currentPage) {
      return;
    }

    lastPage.current = currentPage;
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [currentPage]);

  function selectStyle(next: string) {
    const style = next === "all" ? undefined : next;

    if (style === activeStyle) {
      return;
    }

    void navigate({
      search: (prev) => styleSearch(prev, style),
      replace: true
    });
  }

  function goToPage(next: number) {
    const target = Math.min(Math.max(next, 1), totalPages);

    if (target === currentPage) {
      return;
    }

    void navigate({ search: (prev) => pageSearch(prev, target) });
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-10">
      <SiteHeader />

      <section className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Myanmar Fonts
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          A set of standardized Myanmar Unicode fonts, packaged for the web with
          CSS and npm.
        </p>
      </section>

      <section
        aria-labelledby="preview-heading"
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-2">
          <h2
            className="text-xl font-semibold tracking-tight sm:text-2xl"
            id="preview-heading"
          >
            Preview
          </h2>
        </div>

        <Input
          aria-label="Font preview text"
          fullWidth
          lang="my"
          value={preview}
          onChange={(event) => setPreview(event.target.value)}
        />

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
          <Slider
            aria-label="Font size"
            maxValue={32}
            minValue={8}
            step={1}
            value={fontSize}
            onChange={(value) => {
              if (typeof value === "number") {
                setFontSize(value);
              }
            }}
          >
            <Label>Font size</Label>
            <Slider.Output>
              {({ state }) => `${state.getThumbValueLabel(0)}px`}
            </Slider.Output>
            <Slider.Track>
              <Slider.Fill />
              <Slider.Thumb />
            </Slider.Track>
          </Slider>

          <Slider
            aria-label="Line height"
            formatOptions={{ maximumFractionDigits: 1 }}
            maxValue={2.6}
            minValue={1.2}
            step={0.1}
            value={lineHeight}
            onChange={(value) => {
              if (typeof value === "number") {
                setLineHeight(value);
              }
            }}
          >
            <Label>Line height</Label>
            <Slider.Output />
            <Slider.Track>
              <Slider.Fill />
              <Slider.Thumb />
            </Slider.Track>
          </Slider>
        </div>

        <Input
          aria-label="Search fonts"
          fullWidth
          placeholder="Search fonts..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);

            if (page !== 1) {
              void navigate({
                search: (prev) => pageSearch(prev, 1),
                replace: true
              });
            }
          }}
        />

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Style</span>
          <ToggleButtonGroup
            aria-label="Filter fonts by style"
            className="flex flex-wrap gap-1.5"
            disallowEmptySelection
            isDetached
            selectedKeys={new Set([activeStyle ?? "all"])}
            selectionMode="single"
            size="sm"
            onSelectionChange={(keys) => {
              const [next] = keys;

              if (next !== undefined) {
                selectStyle(String(next));
              }
            }}
          >
            <ToggleButton className="h-8 rounded-full px-3 text-xs" id="all">
              All
            </ToggleButton>
            {STYLE_OPTIONS.map((style) => (
              <ToggleButton
                className="h-8 rounded-full px-3 text-xs"
                id={style}
                key={style}
              >
                {fontStyleLabel(style)}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </div>
      </section>

      {visibleFavorites.length > 0 && (
        <section aria-label="Favorite fonts" className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
            Favorites
          </h2>

          {visibleFavorites.map((font) => (
            <FontCard
              font={font}
              fontSize={fontSize}
              isFavorite
              key={font.package}
              lineHeight={lineHeight}
              preview={previewText}
              onToggleFavorite={() => toggleFavorite(font.id)}
            />
          ))}
        </section>
      )}

      {visibleFonts.length > 0 && (
        <section
          aria-label="All fonts"
          className="flex scroll-mt-6 flex-col gap-4"
          ref={listRef}
        >
          <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
            All fonts
          </h2>

          {pageFonts.map((font) => (
            <FontCard
              font={font}
              fontSize={fontSize}
              isFavorite={favorites.includes(font.id)}
              key={font.package}
              lineHeight={lineHeight}
              preview={previewText}
              onToggleFavorite={() => toggleFavorite(font.id)}
            />
          ))}

          <Pagination className="justify-center" size="sm">
            <Pagination.Content className="self-center">
              <Pagination.Item>
                <Pagination.Previous
                  aria-label="Previous page"
                  isDisabled={currentPage === 1}
                  onPress={() => goToPage(currentPage - 1)}
                >
                  <Pagination.PreviousIcon />
                </Pagination.Previous>
              </Pagination.Item>

              {getPageItems(currentPage, totalPages).map((item) =>
                typeof item === "number" ? (
                  <Pagination.Item key={item}>
                    <Pagination.Link
                      aria-label={`Page ${item}`}
                      isActive={item === currentPage}
                      onPress={() => goToPage(item)}
                    >
                      {item}
                    </Pagination.Link>
                  </Pagination.Item>
                ) : (
                  <Pagination.Item key={item}>
                    <Pagination.Ellipsis />
                  </Pagination.Item>
                )
              )}

              <Pagination.Item>
                <Pagination.Next
                  aria-label="Next page"
                  isDisabled={currentPage === totalPages}
                  onPress={() => goToPage(currentPage + 1)}
                >
                  <Pagination.NextIcon />
                </Pagination.Next>
              </Pagination.Item>
            </Pagination.Content>
          </Pagination>
        </section>
      )}

      {matchingFonts.length === 0 && (
        <p className="text-sm text-muted">
          No fonts match {query ? `“${search.trim()}”` : "the current filters"}.
        </p>
      )}

      <footer className="border-t border-border/70 pt-6 text-xs text-muted">
        <p>
          Repository code uses the MIT license. Font files keep their licenses.
          See each font&apos;s details and license file.
        </p>
        <p className="mt-2">
          Built by{" "}
          <a
            className="text-accent hover:underline"
            href="https://github.com/sithu-khant"
          >
            Sithu Khant
          </a>{" "}
          at{" "}
          <a className="text-accent hover:underline" href={COMPANY.url}>
            {COMPANY.name}
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
