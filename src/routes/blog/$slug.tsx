import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Blocks, InfoPage } from "@/components/site-chrome";
import { getPost } from "@/lib/site/content";
import { AFFILIATE_DISCLOSURE, blockHasAffiliate } from "@/lib/site/rich-text";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} · Takehome` },
          { name: "description", content: loaderData.description },
        ]
      : [{ title: "Article · Takehome" }],
  }),
  notFoundComponent: PostMissing,
  component: PostPage,
});

function PostPage() {
  const post = Route.useLoaderData();
  return (
    <InfoPage eyebrow={post.date} title={post.title} lede={post.description} share={<ShareArticle title={post.title} slug={post.slug} />}>
      {post.blocks.some(blockHasAffiliate) ? <p>{AFFILIATE_DISCLOSURE}</p> : null}
      <Blocks blocks={post.blocks} />
      <p>
        <Link to="/blog" className="font-medium underline decoration-line underline-offset-2">
          All articles
        </Link>
      </p>
    </InfoPage>
  );
}

function ShareArticle({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const url = `https://paycheck.samadrobinson.com/docs/blog/${slug}.html`;

  async function share() {
    const bridge = (window as Window & { PaycheckShare?: { share: (title: string, url: string) => void } }).PaycheckShare;
    if (bridge) {
      bridge.share(title, url);
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share({ title, text: title, url });
      } catch {
        return;
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <p className="mt-4">
      <button
        type="button"
        onClick={() => void share()}
        className="h-11 rounded-full border border-line bg-card px-4 text-sm font-semibold text-ink"
      >
        {copied ? "Link copied" : "Share"}
      </button>
    </p>
  );
}

function PostMissing() {
  return (
    <InfoPage eyebrow="Blog" title="Article not found">
      <p>That article is not on this site.</p>
      <p>
        <Link to="/blog" className="font-medium underline decoration-line underline-offset-2">
          Back to the blog
        </Link>
      </p>
    </InfoPage>
  );
}
