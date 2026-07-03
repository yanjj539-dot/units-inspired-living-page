import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useRef } from "react";
import { heroTags, images, quickStats } from "../data/siteData";
import { fadeUp, staggerGroup } from "../lib/motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 72]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate min-h-[92svh] overflow-hidden bg-brand-blue px-4 pb-10 pt-28 text-white sm:px-6 lg:pt-32"
      aria-labelledby="hero-title"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-28 bg-white/10"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />

      <div className="mx-auto grid max-w-[1440px] gap-6 lg:grid-cols-12 lg:items-end">
        <motion.div
          className="lg:col-span-7"
          variants={staggerGroup}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 inline-flex rounded-full bg-brand-yellow px-4 py-2 text-sm font-black uppercase text-brand-black"
          >
            Student homes with a pulse
          </motion.p>
          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="display-tight max-w-[10ch] font-display text-[clamp(4rem,7.6vw,8.4rem)] font-black"
          >
            Home of the uniquely awesome.
          </motion.h1>
        </motion.div>

        <motion.div
          className="grid gap-5 lg:col-span-5 lg:pb-8"
          variants={staggerGroup}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={fadeUp} className="max-w-xl text-lg font-semibold leading-relaxed text-white/90 sm:text-2xl">
            All-inclusive living with everything you need to live, study and connect.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#units"
              className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-brand-yellow px-6 py-3 text-base font-black uppercase text-brand-black transition-colors hover:bg-white"
            >
              Book your Unit
            </a>
            <a
              href="#living"
              className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white px-6 py-3 text-base font-black uppercase text-white transition-colors hover:bg-white hover:text-brand-black"
            >
              Explore spaces
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="mx-auto mt-10 grid max-w-[1440px] gap-5 lg:grid-cols-12 lg:items-stretch">
        <motion.figure
          className="image-zoom relative min-h-[380px] overflow-hidden rounded-[2rem] border-4 border-white bg-brand-black shadow-unit sm:min-h-[520px] lg:col-span-8"
          initial={{ opacity: 0.96, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.92, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src={images.hero}
            alt="Bright furnished apartment living room with a sofa, table, and warm sunlight"
            className="absolute inset-0 h-[112%] w-full object-cover"
            style={{ y: imageY }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/34 via-transparent to-transparent" />
          <figcaption className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
            {heroTags.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-black uppercase text-brand-black"
              >
                <Icon className="size-4" />
                {label}
              </span>
            ))}
          </figcaption>
        </motion.figure>

        <motion.aside
          className="grid gap-5 lg:col-span-4"
          variants={staggerGroup}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeUp}
            className="image-zoom relative min-h-[250px] overflow-hidden rounded-[2rem] bg-brand-yellow p-4 text-brand-black shadow-unit"
          >
            <img
              src={images.heroSide}
              alt="Shared lounge table with chairs and warm interior details"
              className="h-full min-h-[250px] w-full rounded-[1.4rem] object-cover"
            />
          </motion.div>
          <motion.div variants={fadeUp} className="rounded-[2rem] bg-white p-6 text-brand-black shadow-unit">
            <div className="grid grid-cols-3 gap-3">
              {quickStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-brand-cream p-4 text-center">
                  <p className="font-display text-3xl font-black">{stat.value}</p>
                  <p className="mt-1 text-xs font-black uppercase leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
            <a
              href="#locations"
              className="focus-ring mt-5 inline-flex items-center gap-2 rounded-full bg-brand-black px-5 py-3 text-sm font-black uppercase text-white transition-colors hover:bg-brand-orange"
            >
              Start the tour
              <ArrowDownRight className="size-4" />
            </a>
          </motion.div>
        </motion.aside>
      </div>
    </section>
  );
}
