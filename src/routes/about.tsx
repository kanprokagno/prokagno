import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/about-page";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KanProkaGno Innovation Private Limited | Our Company" },
      {
        name: "description",
        content:
          "Learn about KanProkaGno Innovation Private Limited’s mission, values, technology work, and team.",
      },
      { property: "og:title", content: "About KanProkaGno Innovation Private Limited" },
      {
        property: "og:description",
        content: "Our mission, values, technology work, and team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});
