import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SocialTooltip } from "@/components/ui/social-media";
import { socialItems } from "@/lib/social-links";

describe("Footer social links", () => {
  it("links to the supplied Caribang Instagram and Facebook pages", () => {
    render(<SocialTooltip items={socialItems} />);

    const instagram = screen.getByRole("link", { name: "Caribang on Instagram" });
    const facebook = screen.getByRole("link", { name: "Caribang on Facebook" });

    expect(instagram.getAttribute("href")).toBe("https://www.instagram.com/caribang/");
    expect(facebook.getAttribute("href")).toBe(
      "https://www.facebook.com/share/1SDPutBfmy/?mibextid=wwXIfr",
    );
  });
});
