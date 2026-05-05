"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface SearchItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
}

export default function SearchButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [results, setResults] = useState<SearchItem[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load search index
  useEffect(() => {
    fetch("/search-index.json")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch(() => {});
  }, []);

  // Filter results
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    setResults(
      items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((t) => t.includes(q))
      )
    );
  }, [query, items]);

  const openModal = useCallback(() => {
    setIsOpen(true);
    dialogRef.current?.showModal();
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    dialogRef.current?.close();
    setQuery("");
  }, []);

  // Keyboard shortcut: Ctrl/Cmd + K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          closeModal();
        } else {
          openModal();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, openModal, closeModal]);

  return (
    <>
      <button
        className="hover:text-accent ms-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-md"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={openModal}
        type="button"
      >
        <svg
          aria-hidden="true"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0h24v24H0z" stroke="none" />
          <path d="M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0M21 21l-6-6" />
        </svg>
        <span className="sr-only">Open Search</span>
      </button>
      <dialog
        ref={dialogRef}
        aria-label="search"
        className="bg-global-bg h-full max-h-full w-full max-w-full border border-zinc-400 shadow-sm backdrop:backdrop-blur-sm open:flex sm:mx-auto sm:mt-16 sm:mb-auto sm:h-max sm:max-h-[calc(100%-8rem)] sm:min-h-[15rem] sm:w-5/6 sm:max-w-[48rem] sm:rounded-md"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        <div className="flex grow flex-col gap-4 p-6 pt-12 sm:pt-6">
          <button
            className="ms-auto cursor-pointer rounded-md bg-zinc-200 p-2 font-semibold dark:bg-zinc-700"
            onClick={closeModal}
          >
            Close
          </button>
          <input
            ref={inputRef}
            type="search"
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-md border border-zinc-300 bg-zinc-100 px-4 py-2 text-sm focus:border-accent focus:outline-none dark:border-zinc-600 dark:bg-zinc-800"
          />
          {results.length > 0 && (
            <ul className="space-y-2 overflow-y-auto">
              {results.map((item) => (
                <li key={item.slug}>
                  <a
                    href={`/posts/${item.slug}/`}
                    className="block rounded-md p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    onClick={closeModal}
                  >
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-muted mt-1 text-xs line-clamp-2">
                      {item.description}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          )}
          {query && results.length === 0 && (
            <p className="text-muted text-center text-sm">No results found.</p>
          )}
        </div>
      </dialog>
    </>
  );
}
