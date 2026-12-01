import { ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const privacySections = [
  {
    title: "Information the enquiry form asks for",
    copy: "The project form requests a name, email address, an optional service choice, and a project message. Confirm how submissions are stored, who can access them, and how long they are retained before this draft is published as a complete notice.",
  },
  {
    title: "Optional analytics",
    copy: "The current site code is designed to load configured analytics only after a visitor accepts. Confirm whether any analytics are enabled, which providers and cookies are involved, and how visitors can change their choice.",
  },
  {
    title: "Details still to confirm",
    copy: "The hosting and form-processing providers, retention periods, data-subject request process, privacy contact, and applicable legal jurisdiction must be supplied and reviewed by DK.",
  },
];

const termsSections = [
  {
    title: "Website information",
    copy: "The site describes services and selected work. Confirm how service availability, project scope, pricing, and any estimates will be agreed before work begins.",
  },
  {
    title: "External services and links",
    copy: "The site links to external platforms and third-party services. Their content, terms, and privacy practices are controlled by those providers.",
  },
  {
    title: "Details still to confirm",
    copy: "Before publication, DK must review intellectual-property terms, permitted use of site content, liability language, governing law, and a valid contact channel with qualified legal advice where needed.",
  },
];

const PolicyPages = () => {
  const { pathname } = useLocation();
  const isPrivacy = pathname === "/privacy";
  const title = isPrivacy ? "Privacy notice" : "Website terms";
  const sections = isPrivacy ? privacySections : termsSections;

  return (
    <>
      <section className="page-container pb-14 pt-32 md:pb-20 md:pt-40">
        <p className="eyebrow mb-5 text-brand-blue">Review required before publication</p>
        <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">This is a working draft, not a complete legal document. It is not published for indexing and should not be treated as legal advice.</p>
      </section>
      <section className="border-y border-border bg-surface">
        <div className="page-container section-space">
          <div className="mb-10 border-l-2 border-brand-blue pl-5">
            <p className="font-mono text-xs uppercase text-brand-blue">Draft status</p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">Project-specific facts still need confirmation. Do not rely on this page as a final privacy notice or set of website terms.</p>
          </div>
          <div className="max-w-4xl border-t border-border">
            {sections.map((section, index) => (
              <article className="grid gap-4 border-b border-border py-6 md:grid-cols-12 md:gap-8" key={section.title}>
                <h2 className="font-display text-xl font-semibold md:col-span-4"><span className="mr-3 font-mono text-xs text-brand-blue">0{index + 1}</span>{section.title}</h2>
                <p className="text-sm leading-7 text-muted-foreground md:col-span-7 md:col-start-6">{section.copy}</p>
              </article>
            ))}
          </div>
          <Button asChild className="mt-8 min-h-11 rounded-sm" variant="outline"><Link to="/">Return home <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  );
};

export default PolicyPages;