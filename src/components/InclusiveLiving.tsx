import { motion } from "framer-motion";
import { livingModules } from "../data/siteData";
import { fadeUp, staggerGroup, viewport } from "../lib/motion";

export function InclusiveLiving() {
  return (
    <section id="living" className="bg-brand-yellow px-4 py-20 text-brand-black sm:px-6 lg:py-28" aria-labelledby="living-title">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          className="grid gap-7 lg:grid-cols-12 lg:items-end"
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.h2
            id="living-title"
            variants={fadeUp}
            className="display-tight font-display text-[clamp(3.8rem,9vw,9rem)] font-black lg:col-span-7"
          >
            Everything included.
          </motion.h2>
          <motion.div variants={fadeUp} className="rounded-[2rem] bg-brand-black p-6 text-white lg:col-span-5">
            <p className="text-lg font-semibold leading-relaxed">
              One home base, one clear bill, and a stack of useful spaces around it. The page is built as modular units,
              each with its own color, rhythm, and job.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-5 lg:grid-cols-3"
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {livingModules.map((module, index) => (
            <motion.article
              key={module.title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="image-zoom overflow-hidden rounded-[2rem] bg-white p-4 shadow-unit"
            >
              <div className="overflow-hidden rounded-[1.4rem]">
                <img
                  src={module.image}
                  alt={`${module.title} inside a modern student living building`}
                  className="h-72 w-full object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
              <div className="p-3 pt-5">
                <p className={`${module.accent} mb-4 inline-flex rounded-full px-3 py-2 text-xs font-black uppercase`}>
                  {module.label}
                </p>
                <h3 className="font-display text-4xl font-black leading-none">{module.title}</h3>
                <p className="mt-4 text-base font-semibold leading-relaxed text-brand-black/72">{module.copy}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
