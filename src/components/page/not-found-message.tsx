import { ButtonLink } from "@/components/ui/button-link";

export function NotFoundMessage() {
  return (
    <section className="shell flex min-h-[70svh] flex-col items-start justify-center py-24">
      <h1 className="max-w-2xl text-display">We can&rsquo;t find that page</h1>
      <p className="mt-6 max-w-md text-lg text-muted">
        The address may have changed, or the page may not be ready yet.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink href="/services">See our services</ButtonLink>
      </div>
    </section>
  );
}
