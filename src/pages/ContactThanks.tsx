import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ContactThanks = () => (
  <section className="page-container flex min-h-[65vh] flex-col justify-center py-24">
    <p className="eyebrow mb-5 text-brand-success">Enquiry received</p>
    <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">Thank you for sharing the details.</h1>
    <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">Your message has been submitted. You can continue exploring the work and services while you wait for a reply.</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <Button asChild className="min-h-11 rounded-sm"><Link to="/projects">Explore the work <ArrowRight aria-hidden="true" /></Link></Button>
      <Button asChild className="min-h-11 rounded-sm" variant="outline"><Link to="/">Return home</Link></Button>
    </div>
  </section>
);

export default ContactThanks;