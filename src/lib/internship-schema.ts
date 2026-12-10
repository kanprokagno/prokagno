import { z } from "zod";

/**
 * Internship application rules.
 *
 * Kept free of server-only imports so the form and the `/api/internships`
 * handler validate against exactly the same contract.
 */
export const internshipTracks = [
  {
    id: "pcb-design",
    label: "PCB Design",
    summary: "Schematic capture, layout, and board bring-up for our own hardware.",
  },
  {
    id: "iot-robotics",
    label: "IoT & Robotics",
    summary: "Sensors, motor control, and field-ready connected devices.",
  },
  {
    id: "aiot",
    label: "AIoT",
    summary: "Edge inference and telemetry on microcontrollers and small boards.",
  },
] as const;

export type InternshipTrackId = (typeof internshipTracks)[number]["id"];

export const internshipTrackIds = internshipTracks.map((track) => track.id) as [
  InternshipTrackId,
  ...InternshipTrackId[],
];

export const internshipTrackLabels: Record<InternshipTrackId, string> = {
  "pcb-design": "PCB Design",
  "iot-robotics": "IoT & Robotics",
  aiot: "AIoT",
};

export const resumeMaxBytes = 5 * 1024 * 1024;
export const resumeExtensions = [".pdf", ".doc", ".docx"] as const;
export const resumeAccept = resumeExtensions.join(",");

const phonePattern = /^[0-9+()][0-9+()\s-]{6,19}$/;

export const internshipSchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().regex(phonePattern, "Enter a phone number we can reach you on."),
    college: z.string().trim().max(160).optional(),
    studyYear: z.string().trim().max(60).optional(),
    track: z.enum(internshipTrackIds),
    portfolio: z.string().trim().max(300).optional(),
    message: z.string().trim().min(20).max(2000),
  })
  .strict();

export type InternshipFormInput = z.infer<typeof internshipSchema>;

export function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Returns a human-readable problem with the uploaded resume, or `null` when it is acceptable. */
export function resumeProblem(file: File): string | null {
  if (file.size === 0) return "Attach your resume to send this application.";
  if (file.size > resumeMaxBytes) {
    return `Your resume is ${formatFileSize(file.size)}. Please keep it under ${formatFileSize(resumeMaxBytes)}.`;
  }

  const name = file.name.toLowerCase();
  if (!resumeExtensions.some((extension) => name.endsWith(extension))) {
    return "Upload your resume as a PDF, DOC, or DOCX file.";
  }

  return null;
}
