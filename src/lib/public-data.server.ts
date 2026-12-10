import { createClient } from "@supabase/supabase-js";

import type { Database, Json, Tables } from "@/integrations/supabase/types";
import type { BlogPost, CourseGuidelines, CourseProgram, CourseUnit, OptionalCourseContent } from "@/lib/content-types";

export function createPublicDataClient(url: string, key: string) {
  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(
          typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined,
        );

        if (init?.headers) {
          new Headers(init.headers).forEach((value, header) => headers.set(header, value));
        }

        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }

        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

function readStringList(value: Json | null | undefined): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function readObject(value: Json | null | undefined): { [key: string]: Json | undefined } | null {
  return value !== null && value !== undefined && typeof value === "object" && !Array.isArray(value)
    ? value
    : null;
}

function readString(value: Json | undefined): string | null {
  return typeof value === "string" ? value : null;
}

function readCourseUnits(value: Json): CourseUnit[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((entry, index) => {
    const unit = readObject(entry);
    const title = unit ? readString(unit["title"]) : null;
    if (!unit || !title) return [];

    const unitValue = unit["unit"];
    return [
      {
        unit:
          typeof unitValue === "string" || typeof unitValue === "number" ? unitValue : index + 1,
        title,
        duration: readString(unit["duration"]),
        topics: readStringList(unit["topics"]),
      },
    ];
  });
}

function readGuidelines(value: Json | null): CourseGuidelines | null {
  const guidelines = readObject(value);
  if (!guidelines) return null;
  return {
    dos: readStringList(guidelines["dos"]),
    donts: readStringList(guidelines["donts"]),
  };
}

function readOptionalContent(value: Json | null): OptionalCourseContent | null {
  const optional = readObject(value);
  if (!optional) return null;
  return {
    title: readString(optional["title"]),
    topics: readStringList(optional["topics"]),
  };
}

type PublicBlogRow = Pick<
  Tables<"blogs">,
  | "author"
  | "content"
  | "description"
  | "image_url"
  | "published_at"
  | "source_id"
  | "tags"
  | "title"
>;

export function toBlogPost(row: PublicBlogRow): BlogPost {
  return {
    id: row.source_id,
    title: row.title,
    description: row.description,
    content: row.content,
    author: row.author,
    image: row.image_url,
    publishedAt: row.published_at,
    tags: row.tags,
  };
}

export function toCourseProgram(row: Tables<"courses">): CourseProgram {
  return {
    id: row.source_id,
    title: row.title,
    subtitle: row.subtitle,
    description: row.description,
    content: row.content,
    author: row.author,
    instructor: row.instructor,
    image: row.image_url,
    duration: row.duration,
    price: row.price,
    seatsAvailable: row.seats_available,
    timeToRead: row.time_to_read,
    publishedAt: row.published_at,
    courseObjectives: readStringList(row.course_objectives),
    courseOutcomes: readStringList(row.course_outcomes),
    courseSyllabus: readCourseUnits(row.course_syllabus),
    guidelines: readGuidelines(row.guidelines),
    optionalContent: readOptionalContent(row.optional_content),
  };
}

export async function listBlogPosts(client: ReturnType<typeof createPublicDataClient>) {
  const { data, error } = await client
    .from("blogs")
    .select("id, source_id, title, description, content, author, image_url, tags, published_at")
    .order("published_at", { ascending: false, nullsFirst: false });

  if (error) throw error;
  return (data ?? []).map(toBlogPost);
}

export async function getBlogPost(client: ReturnType<typeof createPublicDataClient>, sourceId: string) {
  const { data, error } = await client
    .from("blogs")
    .select("id, source_id, title, description, content, author, image_url, tags, published_at")
    .eq("source_id", sourceId)
    .maybeSingle();

  if (error) throw error;
  return data ? toBlogPost(data) : null;
}

export async function listCoursePrograms(client: ReturnType<typeof createPublicDataClient>) {
  const { data, error } = await client
    .from("courses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []).map(toCourseProgram);
}

export async function getCourseProgram(
  client: ReturnType<typeof createPublicDataClient>,
  sourceId: string,
) {
  const { data, error } = await client
    .from("courses")
    .select("*")
    .eq("source_id", sourceId)
    .maybeSingle();

  if (error) throw error;
  return data ? toCourseProgram(data) : null;
}