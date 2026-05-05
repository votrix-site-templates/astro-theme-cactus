import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Oops! You found a missing page!",
  description: "Oops! It looks like this page is lost in space!",
};

export default function NotFound() {
  return (
    <>
      <h1 className="title mb-12">404 | Oops something went wrong</h1>
      <p className="mb-8">Please use the navigation to find your way back</p>
    </>
  );
}
