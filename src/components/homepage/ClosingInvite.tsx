import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

/** Short closing invitation so the homepage ends with one clear next step. */
export const ClosingInvite = () => (
  <section className="border-t border-border/60 bg-background py-16 sm:py-20" aria-labelledby="closing-invite-heading">
    <div className="container mx-auto px-4 text-center">
      <h2 id="closing-invite-heading" className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        Day one on the job is your papers.
        <span className="mt-2 block text-primary">After that, the routine is mine.</span>
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
        Nothing goes out without your say-so.
      </p>
      <Button asChild size="lg" className="mt-6">
        <Link to="/contact">Talk to us</Link>
      </Button>
    </div>
  </section>
);
