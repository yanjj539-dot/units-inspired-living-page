import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { images } from "../data/siteData";
import { slideFromLeft, slideFromRight, viewport } from "../lib/motion";

const tags = ["Events", "Friends", "Open 24/7"];

export function CommunitySection() {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-30, 34]);

  return (
    <section
      ref={ref}
      id="community"
      className="overflow-hidden bg-brand-purple px-4 py-20 text-white sm:px-6 lg:py-28"
      aria-labelledby="community-title"
    >
      <div className="mx-auto grid w-full min-w-0 max-w-[1440px] gap-8 lg:grid-cols-12 lg:items-center">
        <motion.div
          variants={slideFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="min-w-0 lg:col-span-5"
        >
          <p className="mb-4 inline-flex rounded-full bg-brand-yellow px-4 py-2 text-sm font-black uppercase text-brand-black">
            Community
          </p>
          <h2 id="community-title" className="display-tight font-display text-[clamp(3.8rem,8vw,8.4rem)] font-black">
            A shared way of living.
          </h2>
          <p className="mt-7 text-lg font-semibold leading-relaxed text-white/86">
            Share dinners, join pop-up events, study beside people building their own next chapter, then close your door
            when you want quiet.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full border-2 border-white px-4 py-2 text-sm font-black uppercase">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.figure
          variants={slideFromRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="image-zoom relative min-h-[420px] min-w-0 overflow-hidden rounded-[2rem] border-4 border-white bg-brand-black shadow-unit lg:col-span-7 lg:min-h-[640px]"
        >
          <motion.img
            src={images.community}
            alt="Young residents gathering in a shared community lounge"
            className="absolute inset-0 h-[110%] w-full object-cover"
            style={{ y }}
            loading="lazy"
          />
          <div className="absolute left-5 top-5 rounded-[1.25rem] bg-brand-blue px-5 py-4 font-display text-4xl font-black leading-none">
            24/7
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
