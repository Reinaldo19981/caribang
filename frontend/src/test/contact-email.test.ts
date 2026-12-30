import { describe, expect, it } from "vitest";
import { buildContactEmail, CONTACT_EMAIL_LOGO_URL } from "@/lib/contact-email";

describe("contact email", () => {
  it("builds a clean inbox email with the Caribang logo, name, email, and message", () => {
    const email = buildContactEmail({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "Hello from the form.\nSecond line.",
    });

    expect(email.to).toBe("info@caribang.com");
    expect(email.replyTo).toBe("ada@example.com");
    expect(email.subject).toBe("Caribang contact from Ada Lovelace");
    expect(email.text).toContain("Name: Ada Lovelace");
    expect(email.text).toContain("Email: ada@example.com");
    expect(email.text).toContain("Hello from the form.");
    expect(email.html).toContain(CONTACT_EMAIL_LOGO_URL);
    expect(email.html).toContain('alt="Caribang"');
    expect(email.html).toContain("Ada Lovelace");
    expect(email.html).toContain("ada@example.com");
    expect(email.html).toContain("Hello from the form.<br />Second line.");
  });

  it("escapes HTML in the submitted fields", () => {
    const email = buildContactEmail({
      name: `<script>alert("x")</script>`,
      email: "ada@example.com",
      message: `<img src=x onerror=alert(1)>`,
    });

    expect(email.html).not.toContain("<script>");
    expect(email.html).not.toContain("<img src=x");
    expect(email.html).toContain("&lt;script&gt;");
    expect(email.html).toContain("&lt;img src=x onerror=alert(1)&gt;");
  });
});
