import { describe, expect, it } from "vitest";

import {
  resumeStoragePath,
  toInternshipApplicationRow,
  type InternshipApplicationPayload,
} from "@/lib/internship-applications.server";

const application: InternshipApplicationPayload = {
  track: "pcb-design",
  name: "Ada Lovelace",
  email: "ada@example.com",
  phone: "+91 90000 00000",
  note: "I design and bring up my own boards.",
};

describe("toInternshipApplicationRow", () => {
  it("starts applications in the new status with empty optional fields nulled", () => {
    const row = toInternshipApplicationRow("app-1", application, null, null);

    expect(row).toMatchObject({
      id: "app-1",
      status: "new",
      track: "pcb-design",
      college: null,
      study_year: null,
      portfolio: null,
      resume_path: null,
      resume_name: null,
      resume_size: null,
      resume_type: null,
    });
  });

  it("keeps structured fields and resume metadata", () => {
    const row = toInternshipApplicationRow(
      "app-2",
      { ...application, college: " IIT Madras ", studyYear: "3rd year", portfolio: "ada.dev" },
      "app-2/resume.pdf",
      { name: "resume.pdf", size: 2048, type: "application/pdf" },
    );

    expect(row.college).toBe("IIT Madras");
    expect(row.study_year).toBe("3rd year");
    expect(row.portfolio).toBe("ada.dev");
    expect(row.resume_path).toBe("app-2/resume.pdf");
    expect(row.resume_name).toBe("resume.pdf");
    expect(row.resume_size).toBe(2048);
    expect(row.resume_type).toBe("application/pdf");
  });
});

describe("resumeStoragePath", () => {
  it("scopes the resume to the application folder and sanitizes the filename", () => {
    expect(resumeStoragePath("app-3", "my resume/2026.pdf")).toBe("app-3/my_resume-2026.pdf");
  });

  it("falls back to a generic name when the upload name is blank", () => {
    expect(resumeStoragePath("app-4", "")).toBe("app-4/resume");
  });
});
