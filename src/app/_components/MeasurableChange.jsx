"use client";

import { Heart, Timer, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import { RAZORPAY_DONATE_URL } from "@/lib/constants";
import { useRegion } from "@/lib/regionContext";
import { MODES_DATA } from "@/lib/modesData";

const fadeSlide = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
};

export default function MeasurableChange() {
  const { region } = useRegion();
  const currentMode = MODES_DATA[region] || MODES_DATA.national;
  const mc = currentMode.measurableChange;
  const isEmergency = region === "national";

  return (
    <section className="relative overflow-hidden bg-secondary py-section-mobile lg:py-section-desktop">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-full w-1/2 -skew-x-12 bg-on-secondary/5"
        aria-hidden="true"
      />

      <Container className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal className="flex flex-col gap-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h2
              key={region + "-mc-heading"}
              className="font-display text-headline-lg-mobile text-on-secondary md:text-headline-lg"
              {...fadeSlide}
            >
              {mc.heading}
            </motion.h2>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={region + "-mc-desc"}
              className="max-w-md font-sans text-body-lg text-on-secondary/85"
              {...fadeSlide}
            >
              {mc.description}
            </motion.p>
          </AnimatePresence>

          <motion.div
            className="flex items-center gap-4 rounded border border-on-secondary/20 bg-on-secondary/5 p-5"
            whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.1)" }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-on-secondary/10 text-on-secondary">
              {isEmergency ? (
                <Timer size={22} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Award size={22} strokeWidth={1.5} aria-hidden="true" />
              )}
            </span>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-label-caps uppercase text-on-secondary/70">
                {mc.highlightBox.label}
              </span>
              <span className="font-sans text-body-md font-semibold text-on-secondary">
                {mc.highlightBox.text}
              </span>
            </div>
          </motion.div>

          <Button
            href={RAZORPAY_DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="cta"
            inverse
            className="w-fit"
          >
            {isEmergency ? "Support Emergency Relief" : "Support Punjab Impact"}{" "}
            <Heart size={18} strokeWidth={1.5} aria-hidden="true" />
          </Button>
        </Reveal>

        <Reveal delay={0.15}>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded border border-on-secondary/20 bg-on-secondary/20">
            <AnimatePresence initial={false}>
              {mc.stats.map(({ value, label }, index) => {
                const spanFull =
                  mc.stats.length % 2 === 1 && index === mc.stats.length - 1;
                return (
                  <motion.div
                    key={region + "-" + label}
                    className={`flex flex-col-reverse gap-2 bg-secondary p-6 ${
                      spanFull ? "col-span-2" : ""
                    }`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      duration: 0.25,
                      ease: [0.22, 1, 0.36, 1],
                      delay: index * 0.04,
                    }}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                  >
                    <dt className="font-sans text-body-md text-on-secondary/70">
                      {label}
                    </dt>
                    <dd className="font-display text-headline-md text-on-secondary">
                      {value}
                    </dd>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
