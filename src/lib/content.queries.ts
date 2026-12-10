import { queryOptions } from "@tanstack/react-query";

import { getBlogPost, listBlogPosts, getCourseProgram, listCoursePrograms } from "@/lib/content.functions";

export const blogPostsQueryOptions = queryOptions({
  queryKey: ["public", "blog-posts"],
  queryFn: () => listBlogPosts(),
  staleTime: 60_000,
});

export const blogPostQueryOptions = (sourceId: string) =>
  queryOptions({
    queryKey: ["public", "blog-post", sourceId],
    queryFn: () => getBlogPost({ data: { sourceId } }),
    staleTime: 60_000,
  });

export const courseProgramsQueryOptions = queryOptions({
  queryKey: ["public", "course-programs"],
  queryFn: () => listCoursePrograms(),
  staleTime: 60_000,
});

export const courseProgramQueryOptions = (sourceId: string) =>
  queryOptions({
    queryKey: ["public", "course-program", sourceId],
    queryFn: () => getCourseProgram({ data: { sourceId } }),
    staleTime: 60_000,
  });