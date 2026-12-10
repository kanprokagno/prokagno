import { createFileRoute } from "@tanstack/react-router";

import { ProgramsPage } from "@/components/pages/programs-page";
import { courseProgramsQueryOptions } from "@/lib/content.queries";

export const Route = createFileRoute("/courses/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(courseProgramsQueryOptions),
  head: () => ({
    meta: [
      { title: "Courses | KanProkaGno Innovation Private Limited" },
      {
        name: "description",
        content:
          "Browse technology courses and practical learning programs from KanProkaGno Innovation Private Limited.",
      },
      { property: "og:title", content: "Courses | KanProkaGno Innovation Private Limited" },
      {
        property: "og:description",
        content: "Explore technology courses and practical learning programs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ProgramsPage mode="courses" />,
});
