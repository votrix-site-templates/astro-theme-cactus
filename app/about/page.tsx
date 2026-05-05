import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "I'm a starter theme for Next.js",
};

export default function AboutPage() {
  return (
    <>
      <h1 className="title mb-12">About</h1>
      <div className="prose prose-sm max-w-none">
        <p>
          Hi, I&apos;m a starter blog theme. I&apos;m particularly great for getting you
          started with your own blogging website.
        </p>
        <p>Here are some of my awesome built in features:</p>
        <ul className="list-inside list-disc" role="list">
          <li>I&apos;m ultra fast as I&apos;m a static site</li>
          <li>I&apos;m fully responsive</li>
          <li>I come with a light and dark mode</li>
          <li>I&apos;m easy to customise and add additional content</li>
          <li>I have Tailwind CSS styling</li>
          <li>Syntax highlighted code blocks</li>
          <li>Satori for auto generating OG images for blog posts</li>
        </ul>
        <p>
          Clone or fork my{" "}
          <a
            className="cactus-link inline-block"
            href="https://github.com/chrismwilliams/astro-cactus"
            rel="noreferrer"
            target="_blank"
          >
            repo
          </a>{" "}
          if you like me!
        </p>
      </div>
    </>
  );
}
