import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SectionHeading from "@/components/site/SectionHeading";
import { services } from "@/content/services";

const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const [service, setService] = useState("");
  const [previewNotice, setPreviewNotice] = useState("");

  useEffect(() => {
    const requestedService = searchParams.get("service") ?? "";
    setService(services.some((item) => item.slug === requestedService) ? requestedService : "");
    setPreviewNotice("");
  }, [searchParams]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const hostname = window.location.hostname.toLowerCase();
    const previewHost = hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".lovable.app");
    if (!previewHost) return;
    event.preventDefault();
    setPreviewNotice("This preview does not deliver messages. Please use the published website to send your enquiry.");
  };

  return (
    <>
      <section className="page-container pb-14 pt-32 md:pb-20 md:pt-40">
        <p className="eyebrow mb-5 text-brand-blue">Start a conversation</p>
        <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight md:text-6xl">Tell me what you’re trying to build, create, or improve.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">A little context is enough to begin. I’ll use it to understand the challenge and the next useful step.</p>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="page-container grid gap-12 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-4">
            <SectionHeading eyebrow="Project enquiry" title="A clear brief starts here." description="Share only the details needed to understand your project. Please leave out passwords, payment details, and sensitive account information." />
            <div className="mt-8 border-t border-border pt-5">
              <p className="font-mono text-xs uppercase text-muted-foreground">Useful to include</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                <li>— The problem or idea</li>
                <li>— Who it is for</li>
                <li>— What you already have</li>
                <li>— The decision or next step you need</li>
              </ul>
            </div>
          </div>

          <form
            action="/contact/thanks"
            className="grid gap-6 border border-border bg-background p-5 sm:p-8 md:col-span-7 md:col-start-6"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            method="POST"
            name="project-enquiry"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input name="form-name" type="hidden" value="project-enquiry" />
            <input name="source" type="hidden" value={searchParams.get("source") ?? "contact-page"} />
            <p className="hidden"><Label htmlFor="bot-field">Leave this field empty</Label><Input autoComplete="off" id="bot-field" name="bot-field" tabIndex={-1} /></p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Your name</Label>
                <Input autoComplete="name" id="name" maxLength={120} name="name" placeholder="Name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input autoComplete="email" id="email" maxLength={254} name="email" placeholder="you@example.com" required type="email" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="service">What would you like to discuss?</Label>
              <select
                className="flex h-11 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                id="service"
                name="service"
                onChange={(event) => setService(event.target.value)}
                value={service}
              >
                <option value="">I’m not sure yet</option>
                {services.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Project details</Label>
              <Textarea className="min-h-40 resize-y" id="message" maxLength={5000} name="message" placeholder="What are you working on, and what would be useful to solve next?" required />
              <p className="text-xs leading-5 text-muted-foreground">Please keep the first note focused on the project rather than confidential information.</p>
            </div>

            {previewNotice && <p aria-live="polite" className="border-l-2 border-brand-blue pl-4 text-sm leading-6 text-muted-foreground" role="status">{previewNotice}</p>}

            <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-5 text-muted-foreground">The published site handles enquiries through its form. See the <Link className="underline underline-offset-4 hover:text-foreground" to="/privacy">privacy draft</Link> before sharing personal information.</p>
              <Button className="min-h-12 shrink-0 rounded-sm" size="lg" type="submit">Send enquiry <ArrowUpRight aria-hidden="true" /></Button>
            </div>
          </form>
        </div>
      </section>

      <section className="page-container section-space">
        <div className="flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-semibold">Still deciding what you need?</p>
          <Button asChild className="min-h-11 rounded-sm" variant="outline"><Link to="/services">Explore services <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </>
  );
};

export default ContactPage;