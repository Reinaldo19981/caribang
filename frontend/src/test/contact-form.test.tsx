import { cleanup, render, screen } from "@testing-library/react";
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

afterEach(cleanup);

it("shows a normal contact form with name, email, message, and send", () => {
  const ContactPage = (Route as unknown as { component: ComponentType }).component;
  render(<ContactPage />);
  expect(screen.getByRole("heading", { name: "Contact" })).toBeTruthy();
  expect(screen.getByLabelText("Name")).toBeTruthy();
  expect(screen.getByLabelText("Email")).toBeTruthy();
  expect(screen.getByLabelText("Message")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Send" })).toBeTruthy();
});
