import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/training/$id")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        if (!url || !key) return Response.json({ error: "Training data is temporarily unavailable." }, { status: 500 });

        try {
          const { createPublicDataClient, getCourseProgram } = await import("@/lib/public-data.server");
          const program = await getCourseProgram(createPublicDataClient(url, key), params.id);
          return program
            ? Response.json(program)
            : Response.json({ error: "Training not found" }, { status: 404 });
        } catch (error) {
          console.error("Unable to serve a public training program", error);
          return Response.json({ error: "Training data is temporarily unavailable." }, { status: 500 });
        }
      },
    },
  },
});