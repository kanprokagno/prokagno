import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import type { BlogPost, CourseProgram, QueryResult } from "@/lib/content-types";

const sourceIdSchema = z.object({ sourceId: z.string().trim().min(1).max(200) });

export const listBlogPosts = createServerFn({ method: "GET" }).handler(
  async (): Promise<QueryResult<BlogPost[]>> => {
    try {
      const url = process.env["SUPABASE_URL"];
      const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
      if (!url || !key) throw new Error("Cloud configuration is unavailable.");

      const { createPublicDataClient, listBlogPosts: readPosts } = await import(
        "@/lib/public-data.server"
      );
      const posts = await readPosts(createPublicDataClient(url, key));
      return { data: posts, error: null };
    } catch (error) {
      console.error("Unable to load public blog posts", error);
      return { data: [], error: "Articles are temporarily unavailable." };
    }
  },
);

export const getBlogPost = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => sourceIdSchema.parse(input))
  .handler(async ({ data }): Promise<QueryResult<BlogPost | null>> => {
    try {
      const url = process.env["SUPABASE_URL"];
      const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
      if (!url || !key) throw new Error("Cloud configuration is unavailable.");

      const { createPublicDataClient, getBlogPost: readPost } = await import(
        "@/lib/public-data.server"
      );
      const post = await readPost(createPublicDataClient(url, key), data.sourceId);
      return { data: post, error: null };
    } catch (error) {
      console.error("Unable to load a public blog post", error);
      return { data: null, error: "This article is temporarily unavailable." };
    }
  });

export const listCoursePrograms = createServerFn({ method: "GET" }).handler(
  async (): Promise<QueryResult<CourseProgram[]>> => {
    try {
      const url = process.env["SUPABASE_URL"];
      const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
      if (!url || !key) throw new Error("Cloud configuration is unavailable.");

      const { createPublicDataClient, listCoursePrograms: readPrograms } = await import(
        "@/lib/public-data.server"
      );
      const programs = await readPrograms(createPublicDataClient(url, key));
      return { data: programs, error: null };
    } catch (error) {
      console.error("Unable to load public training programs", error);
      return { data: [], error: "Training programs are temporarily unavailable." };
    }
  },
);

export const getCourseProgram = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => sourceIdSchema.parse(input))
  .handler(async ({ data }): Promise<QueryResult<CourseProgram | null>> => {
    try {
      const url = process.env["SUPABASE_URL"];
      const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
      if (!url || !key) throw new Error("Cloud configuration is unavailable.");

      const { createPublicDataClient, getCourseProgram: readProgram } = await import(
        "@/lib/public-data.server"
      );
      const program = await readProgram(createPublicDataClient(url, key), data.sourceId);
      return { data: program, error: null };
    } catch (error) {
      console.error("Unable to load a public training program", error);
      return { data: null, error: "This training program is temporarily unavailable." };
    }
  });