import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { locations } from "../data/siteData";
import { fadeUp, staggerGroup, viewport } from "../lib/motion";

export function Locations() {
  return (
    <section id="locations" className="bg-brand-cream px-4 py-20 sm:px-6 lg:py-28" aria-labelledby="locations-title">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <motion.h2
            id="locations-title"
            variants={fadeUp}
            className="display-tight font-display text-[clamp(3.6rem,8vw,8.4rem)] font-black lg:col-span-7"
          >
            Live close to everything.
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-2xl text-lg font-semibold leading-relaxed text-brand-black/72 lg:col-span-5">
            Pick a unit that keeps the city within reach: lectures, transit, groceries, studios, nightlife, and the
            quiet corner you need after all of it.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-5 md:grid-cols-3"
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          {locations.map((location, index) => (
            <motion.article
              key={location.city}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              className={`${location.color} image-zoom group overflow-hidden rounded-[2rem] p-4 shadow-unit`}
            >
              <div className="overflow-hidden rounded-[1.4rem]">
                <img
                  src={location.image}
                  alt={`${location.city} neighborhood lifestyle`}
                  className="h-64 w-full object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
              <div className="px-2 pb-2 pt-5">
                <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-xs font-black uppercase text-brand-black">
                  <MapPin className="size-4" />
                  {location.status}
                </p>
                <h3 className="font-display text-4xl font-black leading-none">{location.city}</h3>
                <p className="mt-4 text-base font-semibold leading-relaxed opacity-85">{location.copy}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
