import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const validInquiry = {
  name: "Alex Customer",
  email: "alex@example.com",
  subject: "Course question",
  message: "Please tell me more about your training programs.",
};

describe("contact form validation", () => {
  it("accepts a complete inquiry", () => {
    expect(contactSchema.safeParse(validInquiry).success).toBe(true);
  });

  it("requires a name, a valid email address, and a message", () => {
    expect(contactSchema.safeParse({ name: " ", email: "not-an-email", message: "" }).success).toBe(false);
  });

  it("limits names to 120 characters", () => {
    expect(contactSchema.safeParse({ ...validInquiry, name: "n".repeat(121) }).success).toBe(false);
  });

  it("limits email addresses to 254 characters", () => {
    const longEmail = `${"a".repeat(250)}@b.co`;
    expect(contactSchema.safeParse({ ...validInquiry, email: longEmail }).success).toBe(false);
  });

  it("limits subjects to 160 characters", () => {
    expect(contactSchema.safeParse({ ...validInquiry, subject: "s".repeat(161) }).success).toBe(false);
  });

  it("limits messages to 5,000 characters", () => {
    expect(contactSchema.safeParse({ ...validInquiry, message: "m".repeat(5001) }).success).toBe(false);
  });
});