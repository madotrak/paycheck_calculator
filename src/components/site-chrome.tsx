import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AdsenseBanner } from "@/components/adsense-banner";
import type { Block } from "@/lib/site/content";
import { richParts } from "@/lib/site/rich-text";

const LINKS = [
  { to: "/", label: "Calculator" },
  { to: "/about", label: "About" },
  { to: "/sources", label: "Government Sources" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.samadrobinson.paycheck";
const SITE_URL = "https://paycheck.samadrobinson.com/";

export function StoreLinks() {
  return (
    <div className="store-links">
      <a className="play-badge" href={PLAY_URL} rel="noopener noreferrer" target="_blank">
        <img src="/play-badge.png" alt="Get it on Google Play" />
      </a>
      <a className="app-home" href={SITE_URL}>
        Open the website
      </a>
    </div>
  );
}

export function SiteNav() {
  return (
    <div className="flex flex-col gap-2">
      <Link to="/" className="inline-flex w-fit items-center">
        <img src="/logo.png" alt="" className="h-10 w-auto rounded-lg bg-white px-1" />
        <span className="sr-only">Takehome</span>
      </Link>
      <nav aria-label="Site" className="-mx-1 flex flex-wrap">
      {LINKS.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          activeOptions={{ exact: link.to === "/" }}
          className="inline-flex h-11 items-center rounded-lg px-3 text-sm font-medium text-muted"
          activeProps={{
            className: "inline-flex h-11 items-center rounded-lg bg-inset px-3 text-sm font-medium text-ink",
          }}
        >
          {link.label}
        </Link>
      ))}
      </nav>
      <ThemeToggle />
      <StoreLinks />
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("takehome-theme", next ? "dark" : "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#141618" : "#f2f1ee");
    setDark(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      className="h-11 self-start rounded-lg border border-line bg-card px-3 text-sm font-medium text-ink"
    >
      {dark ? "Light" : "Dark"}
    </button>
  );
}

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-3 border-t border-line pt-4 text-sm text-muted">
      <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-1">
        <Link to="/about" className="underline decoration-line underline-offset-2">
          About
        </Link>
        <Link to="/sources" className="underline decoration-line underline-offset-2">
          Government Sources
        </Link>
        <Link to="/privacy" className="underline decoration-line underline-offset-2">
          Privacy
        </Link>
        <Link to="/faq" className="underline decoration-line underline-offset-2">
          FAQ
        </Link>
        <Link to="/contact" className="underline decoration-line underline-offset-2">
          Contact
        </Link>
        <Link to="/blog" className="underline decoration-line underline-offset-2">
          Blog
        </Link>
      </nav>
      <p className="text-faint">Not affiliated with any government agency. Estimates only.</p>
      <p className="text-faint">Estimates for a W-2 paycheck. Not tax or payroll advice.</p>
    </footer>
  );
}

export function InfoPage({
  eyebrow,
  title,
  lede,
  share,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  share?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <AdsenseBanner />
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-10">
        <SiteNav />
        <header>
          <p className="text-sm font-medium text-muted">{eyebrow}</p>
          <h1 className="font-display text-title font-semibold tracking-tight">{title}</h1>
          {lede ? <p className="mt-3 max-w-prose text-muted">{lede}</p> : null}
          {share}
        </header>
        <article className="flex max-w-prose flex-col gap-4">{children}</article>
        <SiteFooter />
      </div>
    </main>
  );
}

function RichText({ text }: { text: string }) {
  return richParts(text).map((part, index) => {
    if (part.kind === "text") return <span key={index}>{part.value}</span>;
    return (
      <span key={index}>
        <a
          className="font-medium underline decoration-line underline-offset-2"
          href={part.href}
          rel={part.affiliate ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer"}
          target="_blank"
        >
          {part.label}
        </a>
        {part.affiliate ? " (affiliate)" : null}
      </span>
    );
  });
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} className="font-display text-xl font-semibold tracking-tight">
              {block.text}
            </h2>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="list-disc pl-5">
              {block.items.map((item) => (
                <li key={item} className="mt-1">
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "link") {
          return (
            <p key={index}>
              <a
                className="font-medium underline decoration-line underline-offset-2"
                href={block.href}
                rel={block.affiliate ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer"}
                target="_blank"
              >
                {block.text}
              </a>
              {block.affiliate ? " (affiliate)" : null}
            </p>
          );
        }
        if (block.type === "img") {
          return <img key={index} src={block.src} alt={block.alt} className="w-full max-w-prose rounded-3xl" />;
        }
        return (
          <p key={index}>
            <RichText text={block.text} />
          </p>
        );
      })}
    </>
  );
}
