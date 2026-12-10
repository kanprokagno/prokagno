import { createFileRoute, notFound } from "@tanstack/react-router";

import { CourseDetailPage } from "@/components/pages/course-detail-page";
import { courseProgramQueryOptions } from "@/lib/content.queries";

export const Route = createFileRoute("/courses/$id")({
  loader: async ({ context, params }) => {
    const result = await context.queryClient.ensureQueryData(courseProgramQueryOptions(params.id));
    if (!result.data && !result.error) throw notFound();
    return result;
  },
  head: ({ loaderData }) => {
    const program = loaderData?.data;
    const title = program
      ? `${program.title} | Courses | KanProkaGno Innovation Private Limited`
      : "Course | KanProkaGno Innovation Private Limited";
    const description =
      program?.description ??
      "Review course information from KanProkaGno Innovation Private Limited.";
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
  component: CourseDetailRoute,
});

function CourseDetailRoute() {
  const { id } = Route.useParams();
  return <CourseDetailPage sourceId={id} mode="courses" />;
}
