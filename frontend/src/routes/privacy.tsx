import { createFileRoute } from "@tanstack/react-router";
import { CaribangPageLayout } from "@/components/CaribangPageLayout";
import { pageSeo } from "@/lib/seo";

const description =
  "A simple privacy policy for the Caribang website, including cookies and how to contact us.";

export const Route = createFileRoute("/privacy")({
  head: () => pageSeo("Privacy Policy | Caribang", description, "/privacy"),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <CaribangPageLayout title="Privacy Policy" description={description}>
      <section className="ade-gutter pb-28 md:pb-28" aria-label="Privacy policy details">
        <div className="max-w-2xl space-y-10 text-[15px] leading-relaxed text-ink/75 md:text-base">
          <div>
            <h2 className="font-display text-2xl text-ink md:text-3xl">This website</h2>
            <p className="mt-4">
              This policy covers the Caribang website. It describes what this site stores and which other services it
              uses. It does not add extra legal claims beyond how the site works.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink md:text-3xl">Cookies and local storage</h2>
            <p className="mt-4">
              The cookie popup asks you to accept or decline. Your choice is saved in this browser so the popup does not
              keep asking. You can clear that choice by clearing site data for this website.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink md:text-3xl">Fonts and media</h2>
            <p className="mt-4">
              Headings and body text use Helvetica. The header menu uses Suisse Mono from a file
              served with this site. Event photos, posters, and videos on this site are served with
              the pages.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink md:text-3xl">Links to other sites</h2>
            <p className="mt-4">
              Some buttons and icons open Instagram, Facebook, YouTube, or your email app. Those services have their own
              privacy policies.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink md:text-3xl">Contact</h2>
            <p className="mt-4">
              The contact form opens your email app with the name, email, and message you typed, addressed to{" "}
              <a href="mailto:info@caribang.com" className="underline decoration-ink/30 underline-offset-4 hover:text-ink">
                info@caribang.com
              </a>
              . You can also send a DM to @caribang on Instagram.
            </p>
          </div>
        </div>
      </section>
    </CaribangPageLayout>
  );
}
