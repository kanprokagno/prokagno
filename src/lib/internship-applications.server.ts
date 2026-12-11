import type { SupabaseClient } from "@supabase/supabase-js";

import type { createPublicDataClient } from "@/lib/public-data.server";

export const internshipResumeBucket = "internship-resumes";

export const internshipApplicationStatuses = [
  "new",
  "reviewing",
  "shortlisted",
  "interview",
  "offer",
  "rejected",
  "archived",
] as const;

export type InternshipApplicationStatus = (typeof internshipApplicationStatuses)[number];

export type InternshipApplicationPayload = {
  track: string;
  name: string;
  email: string;
  phone: string;
  college?: string | undefined;
  studyYear?: string | undefined;
  portfolio?: string | undefined;
  note: string;
};

export type InternshipResumeUpload = {
  file: File;
  name: string;
  size: number;
  type: string;
};

export type InternshipApplicationRow = {
  id: string;
  status: InternshipApplicationStatus;
  track: string;
  name: string;
  email: string;
  phone: string;
  college: string | null;
  study_year: string | null;
  portfolio: string | null;
  note: string;
  resume_path: string | null;
  resume_name: string | null;
  resume_size: number | null;
  resume_type: string | null;
};

export type SaveInternshipApplicationResult = {
  saved: boolean;
  resumePath: string | null;
  usedApplicationsTable: boolean;
};

/** Storage key for a resume: one folder per application, filename made safe for a URL. */
export function resumeStoragePath(applicationId: string, fileName: string) {
  const cleaned =
    fileName
      .replace(/[\\/]+/g, "-")
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u001f\u007f]/g, "")
      .replace(/[^A-Za-z0-9._-]/g, "_")
      .slice(-120) || "resume";

  return `${applicationId}/${cleaned}`;
}

export function toInternshipApplicationRow(
  id: string,
  application: InternshipApplicationPayload,
  resumePath: string | null,
  resume: { name: string; size: number; type: string } | null,
): InternshipApplicationRow {
  return {
    id,
    status: "new",
    track: application.track,
    name: application.name,
    email: application.email,
    phone: application.phone,
    college: application.college?.trim() || null,
    study_year: application.studyYear?.trim() || null,
    portfolio: application.portfolio?.trim() || null,
    note: application.note,
    resume_path: resumePath,
    resume_name: resume?.name ?? null,
    resume_size: resume?.size ?? null,
    resume_type: resume?.type || null,
  };
}

/**
 * Uploads the resume to the private `internship-resumes` bucket and inserts a
 * structured application row. Returns `saved: false` when the applications
 * table is unavailable so the caller can keep the legacy summary behaviour.
 */
export async function saveInternshipApplication(
  client: ReturnType<typeof createPublicDataClient>,
  application: InternshipApplicationPayload,
  resume: InternshipResumeUpload,
): Promise<SaveInternshipApplicationResult> {
  const applicationId = globalThis.crypto.randomUUID();
  const storagePath = resumeStoragePath(applicationId, resume.name);
  let resumePath: string | null = null;

  const upload = await client.storage
    .from(internshipResumeBucket)
    .upload(storagePath, resume.file, {
      contentType: resume.type || undefined,
      upsert: false,
    });

  if (upload.error) {
    console.error("Unable to store an internship resume", upload.error);
  } else {
    resumePath = upload.data.path;
  }

  // The generated database types predate this table, so query it untyped.
  const db = client as unknown as SupabaseClient;
  const { error } = await db
    .from("internship_applications")
    .insert(toInternshipApplicationRow(applicationId, application, resumePath, resume));

  if (!error) {
    return { saved: true, resumePath, usedApplicationsTable: true };
  }

  console.error("Unable to save an internship application", error);

  if (resumePath) {
    const removed = await client.storage.from(internshipResumeBucket).remove([resumePath]);
    if (removed.error) {
      console.error("Unable to roll back an internship resume upload", removed.error);
    }
    resumePath = null;
  }

  return { saved: false, resumePath, usedApplicationsTable: false };
}
