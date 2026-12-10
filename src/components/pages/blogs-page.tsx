import { useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, BookOpen, CalendarDays, UserRound } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { blogPostsQueryOptions } from "@/lib/content.queries";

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

export function BlogsPage() {
  const { data: result } = useSuspenseQuery(blogPostsQueryOptions);
  const queryClient = useQueryClient();

  return (
    <section className="site-section">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">Knowledge &amp; ideas</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Our blog</h1>
          <div className="site-rule" />
          <p className="mt-5 leading-7 text-muted-foreground">
            Insights, news, and knowledge from our team.
          </p>
        </div>

        {result.error ? (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-y border-border py-5 sm:flex-row sm:items-center">
            <p className="text-sm text-muted-foreground">{result.error}</p>
            <Button
              variant="outline"
              onClick={() =>
                queryClient.invalidateQueries({ queryKey: blogPostsQueryOptions.queryKey })
              }
            >
              Try again
            </Button>
          </div>
        ) : null}

        {result.data.length > 0 ? (
          <div className="mt-12 divide-y divide-border">
            {result.data.map((post) => (
              <article key={post.id} className="grid gap-5 py-8 md:grid-cols-[15rem_1fr] md:gap-8">
                <div className="site-card site-image-frame aspect-[4/3] md:aspect-auto md:h-40">
                  {post.image ? (
                    <img src={post.image} alt={post.title} loading="lazy" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-secondary text-secondary-foreground">
                      <BookOpen size={36} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    {post.author ? (
                      <span className="inline-flex items-center gap-1.5">
                        <UserRound size={14} aria-hidden="true" />
                        {post.author}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={14} aria-hidden="true" />
                      {formatDate(post.publishedAt)}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold sm:text-2xl">{post.title}</h2>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {post.description ??
                      post.content?.slice(0, 180) ??
                      "Read the latest from our team."}
                  </p>
                  {post.tags.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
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
                  <Button asChild variant="link" className="mt-3 justify-start px-0">
                    <Link to="/blogs/$id" params={{ id: post.id }}>
                      Read more <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : result.error ? null : (
          <div className="mt-12 border-y border-border py-16 text-center">
            <BookOpen
              className="mx-auto text-brand-green"
              size={38}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h2 className="mt-4 text-xl font-semibold">No articles are available right now.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Please check back soon for updates from our team.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
