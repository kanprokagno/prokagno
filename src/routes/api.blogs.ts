import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/blogs")({
  server: {
    handlers: {
      GET: async () => {
        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        if (!url || !key) return Response.json({ error: "Content is temporarily unavailable." }, { status: 500 });

        try {
          const { createPublicDataClient, listBlogPosts } = await import("@/lib/public-data.server");
          const posts = await listBlogPosts(createPublicDataClient(url, key));
          return Response.json(posts);
        } catch (error) {
          console.error("Unable to serve public blog posts", error);
          return Response.json({ error: "Content is temporarily unavailable." }, { status: 500 });
        }
      },
    },
  },
});