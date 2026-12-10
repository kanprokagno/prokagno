import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/training")({
  server: {
    handlers: {
      GET: async () => {
        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        if (!url || !key) return Response.json({ error: "Training data is temporarily unavailable." }, { status: 500 });

        try {
          const { createPublicDataClient, listCoursePrograms } = await import("@/lib/public-data.server");
          const programs = await listCoursePrograms(createPublicDataClient(url, key));
          return Response.json(programs);
        } catch (error) {
          console.error("Unable to serve public training programs", error);
          return Response.json({ error: "Training data is temporarily unavailable." }, { status: 500 });
        }
      },
    },
  },
});