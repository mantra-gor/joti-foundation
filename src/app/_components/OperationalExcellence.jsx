"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import Chip from "@/components/ui/Chip";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import Reveal from "@/components/motion/Reveal";
import { useRegion } from "@/lib/regionContext";
import { MODES_DATA } from "@/lib/modesData";

const fadeSlide = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
};

export default function OperationalExcellence() {
  const { region } = useRegion();
  const [hoveredTag, setHoveredTag] = useState(null);
  const [suppressedTag, setSuppressedTag] = useState(null);
  const [tappedTag, setTappedTag] = useState(null);
  const [keyboardFocusTag, setKeyboardFocusTag] = useState(null);
  const currentMode = MODES_DATA[region] || MODES_DATA.national;
  const { eyebrow, heading, description, items } = currentMode.operationalExcellence;

  const handleMouseEnter = (tag) => {
    setHoveredTag(tag);
    setSuppressedTag(null);
  };

  const handleMouseLeave = (tag) => {
    setHoveredTag((prev) => (prev === tag ? null : prev));
    setSuppressedTag((prev) => (prev === tag ? null : prev));
  };

  const handleCardClick = (tag) => {
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      setTappedTag((prev) => (prev === tag ? null : tag));
      return;
    }

    setKeyboardFocusTag(null);
    setSuppressedTag((prev) => (prev === tag ? null : tag));
  };

  const handleFocus = (e, tag) => {
    if (e.currentTarget.matches(":focus-visible")) {
      setKeyboardFocusTag(tag);
    }
  };

  const handleBlur = (tag) => {
    setKeyboardFocusTag((prev) => (prev === tag ? null : prev));
  };

  return (
    <section className="py-section-mobile lg:py-section-desktop">
      <Container className="flex flex-col gap-12">
        <Reveal className="max-w-2xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={region + "-oe-eyebrow"} {...fadeSlide}>
              <SectionEyebrow>{eyebrow}</SectionEyebrow>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.h2
              key={region + "-oe-heading"}
              className="mt-3 mb-4 font-display text-headline-lg-mobile text-on-background md:text-headline-lg"
              {...fadeSlide}
            >
              {heading}
            </motion.h2>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={region + "-oe-desc"}
              className="font-sans text-body-md text-on-surface-variant"
              {...fadeSlide}
            >
              {description}
            </motion.p>
          </AnimatePresence>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map(({ tag, tone, title, description: itemDesc, image, alt, objectPosition }, index) => {
            const isActive =
              hoveredTag === tag ||
              tappedTag === tag ||
              keyboardFocusTag === tag;
            const isDescriptionShown = isActive && suppressedTag !== tag;
            return (
              <Reveal key={region + "-" + tag} delay={index * 0.1}>
                <motion.article
                  tabIndex={0}
                  onMouseEnter={() => handleMouseEnter(tag)}
                  onMouseLeave={() => handleMouseLeave(tag)}
                  onClick={() => handleCardClick(tag)}
                  onFocus={(e) => handleFocus(e, tag)}
                  onBlur={() => handleBlur(tag)}
                  className="group relative flex min-h-[380px] cursor-pointer flex-col justify-end overflow-hidden rounded bg-inverse-surface p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary lg:h-[420px] lg:p-8"
                >
                  <motion.div
                    className="absolute inset-0"
                    initial={false}
                    animate={{ scale: isActive ? 1.08 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className={`object-cover transition-all duration-700 ease-out ${
                        isActive ? "grayscale-0" : "grayscale"
                      } ${objectPosition ?? "object-center"}`}
                    />
                  </motion.div>

                  {/* Light bottom scrim at rest so the photo stays clear */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Darker scrim faded in when description is visible to keep expanded text legible */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/40"
                    initial={false}
                    animate={{ opacity: isDescriptionShown ? 1 : 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                  />

                  <motion.div
                    className="relative flex flex-col gap-3"
                    initial={false}
                    animate={{ y: isDescriptionShown ? -4 : 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  >
                    <Chip tone={tone} shape="rectangle" className="w-fit">
                      {tag}
                    </Chip>
                    <h3 className="font-display text-2xl leading-tight font-semibold tracking-tight text-inverse-on-surface lg:text-headline-md">
                      {title}
                    </h3>
                    <motion.div
                      className="overflow-hidden"
                      initial={false}
                      animate={
                        isDescriptionShown
                          ? { height: "auto", opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex flex-col gap-2 pt-1">
                        {itemDesc.split("\n").map((paragraph, pIdx) => (
                          <p
                            key={pIdx}
                            className="font-sans text-sm leading-relaxed text-surface-variant lg:text-body-md"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
