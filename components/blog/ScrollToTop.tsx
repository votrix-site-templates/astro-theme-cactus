"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const target = document.getElementById("blog-hero");
    if (!target) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        setShow(!entry.isIntersecting);
      });
    });

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      className={`hover:border-link fixed end-4 bottom-8 z-90 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-transparent bg-zinc-200 text-3xl transition-all duration-300 sm:end-8 sm:h-12 sm:w-12 dark:bg-zinc-700 ${
        show ? "translate-y-0 opacity-100" : "translate-y-28 opacity-0"
      }`}
      onClick={() => document.documentElement.scrollTo({ behavior: "smooth", top: 0 })}
    >
      <span className="sr-only">Back to top</span>
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        focusable="false"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M4.5 15.75l7.5-7.5 7.5 7.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
