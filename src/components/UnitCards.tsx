import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { images, units } from "../data/siteData";
import { fadeUp, staggerGroup, viewport } from "../lib/motion";

export function UnitCards() {
  return (
    <section id="units" className="bg-brand-black px-4 py-20 text-white sm:px-6 lg:py-28" aria-labelledby="units-title">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.div variants={fadeUp} className="lg:col-span-7">
            <p className="mb-4 font-black uppercase text-brand-yellow">Our units</p>
            <h2 id="units-title" className="display-tight font-display text-[clamp(3.7rem,8vw,8rem)] font-black">
              Your room, your rhythm.
            </h2>
          </motion.div>
          <motion.p variants={fadeUp} className="max-w-2xl text-lg font-semibold leading-relaxed text-white/72 lg:col-span-5">
            Studios, shared flats, and premium rooms are arranged as flexible living modules with the essentials already
            handled.
          </motion.p>
        </motion.div>

        <div className="mt-12 grid gap-5 xl:grid-cols-12">
          <motion.figure
            initial={{ opacity: 0.96, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.76, ease: [0.22, 1, 0.36, 1] }}
            viewport={viewport}
            className="image-zoom relative min-h-[420px] overflow-hidden rounded-[2rem] border-4 border-white xl:col-span-5"
          >
            <img
              src={images.premium}
              alt="Premium modern room with bed, desk, and daylight"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute bottom-5 left-5 right-5 rounded-[1.25rem] bg-white p-5 text-brand-black">
              <p className="text-xs font-black uppercase text-brand-orange">Featured unit</p>
              <p className="mt-1 font-display text-4xl font-black">Premium Room</p>
            </figcaption>
          </motion.figure>

          <motion.div
            className="grid gap-5 md:grid-cols-3 xl:col-span-7"
            variants={staggerGroup}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {units.map((unit, index) => (
              <motion.article
                key={unit.name}
                variants={fadeUp}
                whileHover={{ y: -9 }}
                className={`${unit.color} image-zoom flex min-h-[520px] flex-col overflow-hidden rounded-[2rem] p-4 shadow-unit`}
              >
                <div className="overflow-hidden rounded-[1.4rem]">
                  <img
                    src={unit.image}
                    alt={`${unit.name} interior`}
                    className="h-56 w-full object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
                <div className="flex flex-1 flex-col p-3 pt-5">
                  <p className="text-xs font-black uppercase opacity-70">{unit.size}</p>
                  <h3 className="mt-2 break-words font-display text-3xl font-black leading-none xl:text-[2.35rem]">
                    {unit.name}
                  </h3>
                  <ul className="mt-6 grid gap-3">
                    {unit.points.map((point) => (
                      <li key={point} className="flex items-center gap-3 text-sm font-bold">
                        <CheckCircle2 className="size-5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="focus-ring mt-auto inline-flex items-center justify-between rounded-full bg-brand-black px-5 py-3 text-sm font-black uppercase text-white transition-colors hover:bg-brand-orange"
                  >
                    Check details
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#contact"
            className="focus-ring rounded-full bg-brand-yellow px-7 py-4 text-base font-black uppercase text-brand-black transition-colors hover:bg-white"
          >
            Check out our Units
          </a>
        </div>
      </div>
    </section>
  );
}
