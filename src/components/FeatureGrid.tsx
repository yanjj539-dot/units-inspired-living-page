import { motion } from "framer-motion";
import { features } from "../data/siteData";
import { fadeUp, staggerGroup, viewport } from "../lib/motion";

export function FeatureGrid() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:py-28" aria-labelledby="features-title">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          className="max-w-5xl"
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.p variants={fadeUp} className="mb-4 font-black uppercase text-brand-orange">
            Smart living
          </motion.p>
          <motion.h2
            id="features-title"
            variants={fadeUp}
            className="display-tight font-display text-[clamp(3.2rem,7vw,7.4rem)] font-black"
          >
            Designed for everyday ease.
          </motion.h2>
        </motion.div>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {features.map(({ title, copy, icon: Icon }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group rounded-[1.5rem] border-2 border-brand-black bg-brand-cream p-6 transition-colors hover:bg-brand-blue hover:text-white"
            >
              <div className="mb-10 grid size-16 place-items-center rounded-full bg-brand-black text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-brand-yellow group-hover:text-brand-black">
                <Icon className="size-8" strokeWidth={2.1} />
              </div>
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-3 text-sm font-semibold leading-relaxed opacity-75">{copy}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
