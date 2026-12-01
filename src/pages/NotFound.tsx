import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <section className="page-container flex min-h-[65vh] flex-col justify-center py-24">
      <p className="eyebrow mb-5 text-brand-blue">404 / Not found</p>
      <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">This page isn’t here.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">The address may have changed, or the page may not have been published.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild className="min-h-11 rounded-sm"><Link to="/"><ArrowLeft aria-hidden="true" /> Return home</Link></Button>
        <Button asChild className="min-h-11 rounded-sm" variant="outline"><Link to="/projects">Explore the work <ArrowUpRight aria-hidden="true" /></Link></Button>
      </div>
    </section>
  );
};

export default NotFound;
