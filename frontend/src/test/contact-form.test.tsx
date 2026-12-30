import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ComponentType, ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { Route } from "@/routes/contact";

vi.mock("@tanstack/react-router", async () => {
  const actual = await vi.importActual<typeof import("@tanstack/react-router")>("@tanstack/react-router");
  return {
    ...actual,
    createFileRoute: () => (options: { component: ComponentType }) => options,
    Link: ({ to, children, ...props }: { to: string; children: ReactNode }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
  };
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("shows a normal contact form with name, email, message, and send", () => {
  const ContactPage = (Route as unknown as { component: ComponentType }).component;
  render(<ContactPage />);
  expect(screen.getByRole("heading", { name: "Contact" })).toBeTruthy();
  expect(screen.getByLabelText("Name")).toBeTruthy();
  expect(screen.getByLabelText("Email")).toBeTruthy();
  expect(screen.getByLabelText("Message")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Send" })).toBeTruthy();
});

it("submits the contact form to the site and confirms delivery to the inbox", async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ ok: true, to: "info@caribang.com" }),
  });
  vi.stubGlobal("fetch", fetchMock);

  const ContactPage = (Route as unknown as { component: ComponentType }).component;
  render(<ContactPage />);
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello from the form" } });
  fireEvent.click(screen.getByRole("button", { name: "Send" }));

  await waitFor(() => {
    expect(screen.getByRole("status").textContent).toContain("info@caribang.com");
  });
  expect(fetchMock).toHaveBeenCalledWith(
    "/api/contact",
    expect.objectContaining({
      method: "POST",
    }),
  );
});
