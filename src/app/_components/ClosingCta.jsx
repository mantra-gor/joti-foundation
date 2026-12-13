"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { RAZORPAY_DONATE_URL } from "@/lib/constants";
import { useRegion } from "@/lib/regionContext";

export default function ClosingCta() {
  const { region } = useRegion();
  const isEmergency = region === "national";

  return (
    <section className="py-section-mobile lg:py-section-desktop">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-lg bg-surface-container px-8 py-16 text-center md:px-16">
            <div
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-outline-variant/40 md:h-72 md:w-72"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-outline-variant/30 md:h-80 md:w-80"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="max-w-2xl font-display text-headline-lg-mobile text-on-background md:text-headline-lg">
                {isEmergency
                  ? "Help Communities Prepare, Respond and Recover"
                  : "Help Build Healthier and Stronger Communities"}
              </h2>
              <p className="max-w-xl font-sans text-body-lg text-on-surface-variant">
                {isEmergency
                  ? "Your support helps us reach disaster-affected communities quickly and equips them to build resilience and lead their own recovery."
                  : "Your contribution supports children access eye care, young people build confidence through sport, women strengthen their livelihoods and families access safe drinking water."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  href={RAZORPAY_DONATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="cta"
                >
                  Donate Now
                </Button>
                <Button href="/volunteer" variant="ghost">
                  Become a Volunteer
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
