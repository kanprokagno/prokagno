import { createFileRoute } from "@tanstack/react-router";

import { CareersPage } from "@/components/pages/careers-page";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers | KanProkaGno Innovation Private Limited" },
      {
        name: "description",
        content:
          "Build products, hardware, and training with KanProkaGno Innovation Private Limited. Explore role families, how we hire, and how to introduce yourself.",
      },
      { property: "og:title", content: "Careers | KanProkaGno Innovation Private Limited" },
      {
        property: "og:description",
        content:
          "Join a small studio turning emerging technology into working products and practical training.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareersPage,
});
