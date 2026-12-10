import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, CalendarDays, Copy, Share2, UserRound } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { blogPostQueryOptions } from "@/lib/content.queries";

function formatDate(value: string | null) {
  if (!value) return "Date to be announced";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date to be announced";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function BlogDetailPage({ sourceId }: { sourceId: string }) {
  const { data: result } = useSuspenseQuery(blogPostQueryOptions(sourceId));
  const [sharing, setSharing] = useState(false);
  const post = result.data;

  async function sharePost() {
    setSharing(true);
    try {
      const url = window.location.href;
      if (typeof navigator.share === "function") {
        await navigator.share({
          title: post?.title ?? "KanProkaGno Innovation Private Limited",
          url,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        toast.success("Article link copied.");
      } else {
        toast.error("Sharing is not available in this browser.");
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError")
        toast.error("Could not share this article.");
    } finally {
      setSharing(false);
    }
  }

  if (!post) {
    return (
      <section className="site-container site-section text-center">
        <p className="site-eyebrow">Article</p>
        <h1 className="mt-3 text-3xl font-semibold">{result.error ?? "Article not found"}</h1>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/blogs">
            <ArrowLeft aria-hidden="true" /> Back to all articles
          </Link>
        </Button>
      </section>
    );
  }

  return (
    <article className="site-container site-section max-w-5xl">
      <Link
        to="/blogs"
        className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" /> Back to all articles
      </Link>
      <div className="mt-8">
        <p className="site-eyebrow">Company insights</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {post.author ? (
            <span className="inline-flex items-center gap-2">
              <UserRound size={16} aria-hidden="true" />
              {post.author}
            </span>
          ) : null}
          {post.publishedAt ? (
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={16} aria-hidden="true" />
              {formatDate(post.publishedAt)}
            </span>
          ) : null}
        </div>
        {post.tags.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                className="rounded-sm bg-secondary px-2 py-1 text-xs text-secondary-foreground"
                key={tag}
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {post.image ? (
        <div className="site-card site-image-frame mt-8 aspect-[16/8]">
          <img src={post.image} alt={post.title} />
        </div>
      ) : null}

      {post.description ? (
        <p className="mt-8 text-lg font-medium leading-8">{post.description}</p>
      ) : null}
      {post.content ? (
        <div className="mt-6 whitespace-pre-line leading-8 text-muted-foreground">
          {post.content}
        </div>
      ) : null}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <h2 className="font-semibold">Share this article</h2>
        <Button variant="outline" onClick={sharePost} disabled={sharing}>
          {sharing ? <Copy aria-hidden="true" /> : <Share2 aria-hidden="true" />}
          {sharing ? "Sharing…" : "Share"}
        </Button>
      </div>
    </article>
  );
}
