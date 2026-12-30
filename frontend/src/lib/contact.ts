export const CONTACT_INBOX = "info@caribang.com";

export type ContactSubmission = {
  name: string;
  email: string;
  message: string;
  company?: string;
};

export function parseContactSubmission(input: unknown): ContactSubmission | null {
  if (!input || typeof input !== "object") return null;
  const data = input as Record<string, unknown>;
  const name = String(data["name"] ?? "").trim();
  const email = String(data["email"] ?? "").trim();
  const message = String(data["message"] ?? "").trim();
  const company = String(data["company"] ?? "").trim();
  if (!name || !email || !message) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return { name, email, message, company };
}
