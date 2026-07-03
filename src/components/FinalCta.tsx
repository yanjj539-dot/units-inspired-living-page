import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp, staggerGroup, viewport } from "../lib/motion";

export function FinalCta() {
  return (
    <section id="contact" className="overflow-hidden bg-brand-orange px-4 py-20 text-white sm:px-6 lg:py-28" aria-labelledby="cta-title">
      <motion.div
        className="mx-auto max-w-[1440px]"
        variants={staggerGroup}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        <motion.p variants={fadeUp} className="mb-5 font-black uppercase text-brand-black">
          Your next address
        </motion.p>
        <motion.h2
          id="cta-title"
          variants={fadeUp}
          className="display-tight max-w-[10ch] font-display text-[clamp(4rem,11vw,11rem)] font-black"
        >
          Ready to find your unit?
        </motion.h2>
        <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="mailto:your-email@example.com?subject=Book%20your%20Unit"
            className="focus-ring inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-brand-black px-8 py-4 text-base font-black uppercase text-white transition-colors hover:bg-white hover:text-brand-black"
          >
            Book your Unit
            <ArrowRight className="size-5" />
          </a>
          <p className="max-w-md text-base font-bold leading-relaxed text-white/82">
            Send us your city, move-in month, and room style. We will match you with the right living module.
          </p>
        </motion.div>
      </motion.div>

      <div aria-hidden="true" className="mt-16 flex w-[180vw] -translate-x-1/4 gap-4 whitespace-nowrap text-brand-black/18">
        {Array.from({ length: 8 }).map((_, index) => (
          <span key={index} className="font-display text-[clamp(3.5rem,9vw,9rem)] font-black leading-none">
            BOOK YOUR UNIT
          </span>
        ))}
      </div>
    </section>
  );
}
