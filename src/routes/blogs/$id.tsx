import { createFileRoute, notFound } from "@tanstack/react-router";

import { BlogDetailPage } from "@/components/pages/blog-detail-page";
import { blogPostQueryOptions } from "@/lib/content.queries";

export const Route = createFileRoute("/blogs/$id")({
  loader: async ({ context, params }) => {
    const result = await context.queryClient.ensureQueryData(blogPostQueryOptions(params.id));
    if (!result.data && !result.error) throw notFound();
    return result;
  },
  head: ({ loaderData }) => {
    const post = loaderData?.data;
    const title = post
      ? `${post.title} | KanProkaGno Innovation Private Limited`
      : "Article | KanProkaGno Innovation Private Limited";
    const description =
      post?.description ?? "Read an article from KanProkaGno Innovation Private Limited.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BlogDetailRoute,
});

function BlogDetailRoute() {
  const { id } = Route.useParams();
  return <BlogDetailPage sourceId={id} />;
}
