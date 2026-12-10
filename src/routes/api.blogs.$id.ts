import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/blogs/$id")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        if (!url || !key) return Response.json({ error: "Content is temporarily unavailable." }, { status: 500 });

        try {
          const { createPublicDataClient, getBlogPost } = await import("@/lib/public-data.server");
          const post = await getBlogPost(createPublicDataClient(url, key), params.id);
          return post
            ? Response.json(post)
            : Response.json({ error: "Blog not found" }, { status: 404 });
        } catch (error) {
          console.error("Unable to serve a public blog post", error);
          return Response.json({ error: "Content is temporarily unavailable." }, { status: 500 });
        }
      },
    },
  },
});