"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { books, type Book } from "./books";

// Book-cloth colour for each reading group.
const GROUP_COLORS: Record<string, string> = {
  Leadership: "#1f3a5f",
  "Personal Growth": "#2f5d3a",
  Fiction: "#7a2430",
  "Business & Strategy": "#94651c",
  "Lean & Operations": "#2e5e63",
  "History & Biography": "#6b4a2b",
  "Psychology & Communication": "#5a3566",
  "Science & Technology": "#345a7a",
  Creativity: "#a24a22",
  "Philosophy & Society": "#3d3d3d",
};

const SHELF_ROW = 214; // px: spine slot + plank
const PLANK = 16;

// Stable pseudo-random number in [0, 1) from a string, so every spine keeps its look between renders.
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

function spineSize(book: Book) {
  const r = hash(book.title + book.author);
  const width = book.pages ? Math.max(22, Math.min(54, Math.round(book.pages / 11))) : 26 + Math.round(r * 14);
  const height = 150 + Math.round(hash(book.title) * 42);
  return { width, height, shade: 0.82 + r * 0.32 };
}

function coverUrl(book: Book, size: "M" | "L") {
  if (book.cover) return `https://covers.openlibrary.org/b/id/${book.cover}-${size}.jpg`;
  if (book.isbn) return `https://images-na.ssl-images-amazon.com/images/P/${book.isbn}.01.${size === "L" ? "L" : "M"}.jpg`;
  return null;
}

const groups = Object.keys(GROUP_COLORS);

export default function Bookshelf() {
  const [selected, setSelected] = useState<number | null>(null);
  const [filter, setFilter] = useState<string | null>(null);

  const years = useMemo(() => {
    const byYear = new Map<number, { book: Book; index: number }[]>();
    books.forEach((book, index) => {
      const list = byYear.get(book.year) ?? [];
      list.push({ book, index });
      byYear.set(book.year, list);
    });
    return [...byYear.entries()].sort((a, b) => b[0] - a[0]);
  }, []);

  // Navigation order follows the page: newest year first, shelf order within a year.
  const order = useMemo(() => years.flatMap(([, list]) => list.map((x) => x.index)), [years]);

  const stats = useMemo(() => {
    const best = years.reduce((a, b) => (b[1].length > a[1].length ? b : a));
    return {
      total: books.length,
      first: years[years.length - 1][0],
      last: years[0][0],
      bestYear: best[0],
      bestCount: best[1].length,
      rereads: books.filter((b) => b.reread).length,
    };
  }, [years]);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (selected === null) return;
      const pos = order.indexOf(selected);
      const next = order[(pos + dir + order.length) % order.length];
      setSelected(next);
    },
    [order, selected],
  );

  useEffect(() => {
    if (selected === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected, step]);

  const book = selected === null ? null : books[selected];

  return (
    <div
      className="min-h-screen text-[#f3e7cf]"
      style={{
        background:
          "radial-gradient(ellipse at top, #4a3527 0%, #2a1e17 55%, #1b130f 100%)",
      }}
    >
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#1b130f]/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="font-serif text-lg font-semibold tracking-wide text-[#f3e7cf]">
            Division8
          </Link>
          <div className="flex items-center gap-5 text-sm">
            <Link href="/blog" className="text-[#d9c7a6] transition-colors hover:text-white">
              Blog
            </Link>
            <Link href="/briefs/" className="text-[#d9c7a6] transition-colors hover:text-white">
              Briefs
            </Link>
            <span className="border-b-2 border-[#c9a24a] pb-0.5 font-medium text-white">Bookshelf</span>
          </div>
        </div>
      </nav>

      <header className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6">
        <p className="text-sm uppercase tracking-[0.3em] text-[#c9a24a]">A reading journey</p>
        <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">The Bookshelf</h1>
        <p className="mt-3 max-w-2xl text-[#d9c7a6]">
          Every book I&apos;ve read since {stats.first}, shelved by the year I read it. Pick one off the shelf to
          see the cover and what I took from it.
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            [stats.total.toString(), "books"],
            [`${stats.last - stats.first + 1}`, "years of reading"],
            [stats.bestCount.toString(), `in ${stats.bestYear}, the biggest year`],
            [stats.rereads.toString(), "re-reads of favourites"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-lg border border-white/10 bg-black/20 px-4 py-3">
              <dt className="sr-only">{label}</dt>
              <dd className="font-serif text-3xl font-bold text-white">{value}</dd>
              <dd className="text-xs text-[#bfae8e]">{label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Highlight a category">
          {groups.map((g) => {
            const on = filter === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setFilter(on ? null : g)}
                aria-pressed={on}
                className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition-colors ${
                  on ? "border-[#c9a24a] bg-[#c9a24a]/20 text-white" : "border-white/15 text-[#d9c7a6] hover:border-white/40"
                }`}
              >
                <span className="h-3 w-3 rounded-sm" style={{ background: GROUP_COLORS[g] }} />
                {g}
              </button>
            );
          })}
          {filter && (
            <button
              type="button"
              onClick={() => setFilter(null)}
              className="px-2 py-1 text-xs text-[#c9a24a] underline-offset-2 hover:underline"
            >
              Show all
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 pb-24 sm:px-6">
        {years.map(([year, list]) => {
          const matching = filter ? list.filter((x) => x.book.group === filter).length : list.length;
          return (
            <section key={year} aria-labelledby={`year-${year}`}>
              <div className="mb-3 flex items-baseline gap-3">
                <h2 id={`year-${year}`} className="font-serif text-3xl font-bold text-white">
                  {year}
                </h2>
                <span className="text-sm text-[#bfae8e]">
                  {filter ? `${matching} of ${list.length}` : list.length} book{list.length === 1 ? "" : "s"}
                </span>
              </div>

              <div
                className="rounded-md px-3 shadow-[inset_0_10px_30px_rgba(0,0,0,0.55)]"
                style={{
                  background: `repeating-linear-gradient(to bottom,
                    #20160f 0px,
                    #2b1d14 ${SHELF_ROW - PLANK - 1}px,
                    #8a5a34 ${SHELF_ROW - PLANK}px,
                    #6e4526 ${SHELF_ROW - PLANK / 2}px,
                    #4a2e19 ${SHELF_ROW}px)`,
                }}
              >
                <div className="flex flex-wrap">
                  {list.map(({ book: b, index }) => {
                    const { width, height, shade } = spineSize(b);
                    const dim = filter !== null && b.group !== filter;
                    return (
                      <div
                        key={index}
                        className="flex items-end"
                        style={{ height: SHELF_ROW - PLANK, marginBottom: PLANK, marginRight: 2 }}
                      >
                        <button
                          type="button"
                          onClick={() => setSelected(index)}
                          title={`${b.title}${b.author ? ` — ${b.author}` : ""}`}
                          aria-label={`${b.title}${b.author ? ` by ${b.author}` : ""}, read ${b.year}`}
                          className="group relative flex flex-col items-center justify-between overflow-hidden rounded-[3px] py-2 transition-all duration-200 hover:-translate-y-2 focus-visible:-translate-y-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9a24a]"
                          style={{
                            width,
                            height,
                            background: `linear-gradient(90deg, rgba(0,0,0,0.35) 0%, rgba(255,255,255,0.12) 18%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.3) 100%), ${GROUP_COLORS[b.group]}`,
                            filter: `brightness(${shade})`,
                            opacity: dim ? 0.18 : 1,
                            boxShadow: "2px 0 3px rgba(0,0,0,0.45)",
                          }}
                        >
                          <span className="h-[3px] w-full border-y border-[#c9a24a]/70" />
                          <span
                            className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap px-0.5 py-1.5 font-serif text-[11px] font-semibold leading-none tracking-wide text-[#f3e7cf]"
                            style={{ writingMode: "vertical-rl", maxHeight: height - 34 }}
                          >
                            {b.title.split(":")[0]}
                          </span>
                          {b.reread ? (
                            <span className="text-[9px] leading-none text-[#e3c26b]" aria-hidden>
                              ★
                            </span>
                          ) : (
                            <span className="h-[3px] w-full border-y border-[#c9a24a]/70" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

        <p className="pt-4 text-center text-xs text-[#8f7f63]">
          ★ marks a re-read. Covers from{" "}
          <a href="https://openlibrary.org" className="underline hover:text-[#d9c7a6]">
            Open Library
          </a>{" "}
          and Amazon; spine thickness follows page count where it&apos;s known.
        </p>
      </main>

      {book && selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-title"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-y-auto rounded-xl bg-[#f6efe1] text-gray-900 shadow-2xl sm:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-center bg-[#e8dcc4] p-6 sm:w-[42%]">
              <Cover key={selected} book={book} />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
                  style={{ background: GROUP_COLORS[book.group] }}
                >
                  {book.group}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="-mr-2 -mt-2 rounded p-2 text-gray-500 hover:bg-black/5 hover:text-gray-900"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <h3 id="book-title" className="mt-3 font-serif text-2xl font-bold leading-tight text-gray-900">
                {book.title}
              </h3>
              {book.author && <p className="mt-1 text-gray-700">{book.author}</p>}

              <p className="mt-3 text-sm text-gray-500">
                Read in {book.year}
                {book.reread ? " · re-read" : ""}
                {book.pages ? ` · ${book.pages} pages` : ""}
              </p>

              {book.note && (
                <blockquote className="mt-5 border-l-4 border-[#c9a24a] pl-4 font-serif text-[15px] leading-relaxed text-gray-800">
                  {book.note}
                </blockquote>
              )}

              <div className="mt-auto flex flex-wrap gap-3 pt-6 text-sm">
                {book.summary && (
                  <a
                    href={book.summary}
                    className="rounded-lg bg-[#2a1e17] px-4 py-2 font-medium text-[#f3e7cf] hover:bg-[#3b2a20]"
                  >
                    Read my summary →
                  </a>
                )}
                {book.olKey && (
                  <a
                    href={`https://openlibrary.org${book.olKey}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-white"
                  >
                    Open Library ↗
                  </a>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-gray-300/70 pt-4 text-sm text-gray-600">
                <button type="button" onClick={() => step(-1)} className="rounded px-2 py-1 hover:bg-black/5">
                  ← Previous
                </button>
                <span className="hidden text-xs text-gray-400 sm:inline">Arrow keys to browse · Esc to close</span>
                <button type="button" onClick={() => step(1)} className="rounded px-2 py-1 hover:bg-black/5">
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Cover({ book }: { book: Book }) {
  const [failed, setFailed] = useState(false);
  const url = coverUrl(book, "L");

  if (url && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- remote Open Library covers, no image optimisation configured
      <img
        src={url}
        alt={`Cover of ${book.title}`}
        className="max-h-[52vh] w-auto max-w-full rounded shadow-[6px_8px_18px_rgba(0,0,0,0.35)]"
        onError={() => setFailed(true)}
      />
    );
  }

  // Stand-in cover for books Open Library couldn't match.
  return (
    <div
      className="flex aspect-[2/3] w-48 flex-col justify-between rounded p-5 text-[#f3e7cf] shadow-[6px_8px_18px_rgba(0,0,0,0.35)]"
      style={{
        background: `linear-gradient(90deg, rgba(0,0,0,0.3) 0%, rgba(255,255,255,0.1) 6%, rgba(0,0,0,0) 14%), ${GROUP_COLORS[book.group]}`,
      }}
    >
      <span className="h-1 w-full border-y border-[#c9a24a]/80" />
      <div>
        <p className="font-serif text-xl font-bold leading-tight">{book.title.split(":")[0]}</p>
        {book.author && <p className="mt-3 text-sm opacity-80">{book.author}</p>}
      </div>
      <span className="h-1 w-full border-y border-[#c9a24a]/80" />
    </div>
  );
}
