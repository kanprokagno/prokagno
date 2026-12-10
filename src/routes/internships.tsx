import { createFileRoute } from "@tanstack/react-router";

import { InternshipsPage } from "@/components/pages/internships-page";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Internships | KanProkaGno Innovation Private Limited" },
      {
        name: "description",
        content:
          "Apply for a PCB Design, IoT & Robotics, or AIoT internship at KanProkaGno Innovation Private Limited. Fill the form, attach your resume, and work on live hardware.",
      },
      { property: "og:title", content: "Internships | KanProkaGno Innovation Private Limited" },
      {
        property: "og:description",
        content:
          "Three internship tracks across the bench — PCB Design, IoT & Robotics, and AIoT. Apply with your resume in a few minutes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InternshipsPage,
});
