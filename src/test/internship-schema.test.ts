import { describe, expect, it } from "vitest";

import { internshipSchema, resumeMaxBytes, resumeProblem } from "@/lib/internship-schema";

const validApplication = {
  name: "Alex Applicant",
  email: "alex@example.com",
  phone: "+91 98765 43210",
  college: "Andhra Loyola Institute of Engineering",
  studyYear: "3rd year, B.Tech ECE",
  track: "pcb-design",
  portfolio: "https://example.com/portfolio",
  message: "I built a four-layer buck converter and repaired two motor drivers last summer.",
};

function resume(name: string, size = 1024) {
  return new File([new Uint8Array(size)], name, { type: "application/pdf" });
}

describe("internship form validation", () => {
  it("accepts a complete application for each track", () => {
    for (const track of ["pcb-design", "iot-robotics", "aiot"]) {
      expect(internshipSchema.safeParse({ ...validApplication, track }).success).toBe(true);
    }
  });

  it("requires a valid email address and a reachable phone number", () => {
    expect(
      internshipSchema.safeParse({
        ...validApplication,
        email: "not-an-email",
        phone: "abc",
      }).success,
    ).toBe(false);
  });

  it("rejects a track outside the three offered", () => {
    expect(internshipSchema.safeParse({ ...validApplication, track: "sales" }).success).toBe(false);
  });

  it("requires a note and caps it at 2,000 characters", () => {
    expect(internshipSchema.safeParse({ ...validApplication, message: "short" }).success).toBe(
      false,
    );
    expect(
      internshipSchema.safeParse({ ...validApplication, message: "m".repeat(2001) }).success,
    ).toBe(false);
  });

  it("rejects unknown fields", () => {
    expect(internshipSchema.safeParse({ ...validApplication, role: "intern" }).success).toBe(false);
  });
});

describe("resume upload validation", () => {
  it("accepts a PDF, DOC, or DOCX within the size limit", () => {
    expect(resumeProblem(resume("resume.pdf"))).toBeNull();
    expect(resumeProblem(resume("resume.doc"))).toBeNull();
    expect(resumeProblem(resume("resume.docx"))).toBeNull();
  });

  it("rejects other file types", () => {
    expect(resumeProblem(resume("resume.txt"))).toContain("PDF, DOC, or DOCX");
  });

  it("rejects files above the 5 MB limit", () => {
    expect(resumeProblem(resume("resume.pdf", resumeMaxBytes + 1))).toContain("5.0 MB");
  });

  it("rejects an empty file", () => {
    expect(resumeProblem(resume("resume.pdf", 0))).toContain("Attach your resume");
  });
});
