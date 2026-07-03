import { motion } from "framer-motion";
import { values } from "../data/siteData";
import { fadeUp, staggerGroup, viewport } from "../lib/motion";

export function BrandValues() {
  return (
    <section className="bg-brand-cream px-4 py-20 sm:px-6 lg:py-28" aria-labelledby="values-title">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <motion.h2
            id="values-title"
            variants={fadeUp}
            className="display-tight font-display text-[clamp(3.4rem,7vw,7.2rem)] font-black lg:col-span-8"
          >
            The values behind every unit.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg font-semibold leading-relaxed text-brand-black/72 lg:col-span-4">
            The brand system is bright and modular, but the product promise is simple: fewer blockers, more room to live.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-5 md:grid-cols-3"
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {values.map(({ title, copy, icon: Icon, color }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className={`${color} rounded-[2rem] p-7 shadow-unit`}
            >
              <div className="mb-14 grid size-16 place-items-center rounded-full bg-white text-brand-black">
                <Icon className="size-8" strokeWidth={2.1} />
              </div>
              <h3 className="font-display text-5xl font-black leading-none">{title}</h3>
              <p className="mt-5 text-base font-semibold leading-relaxed opacity-80">{copy}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
