import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "../data/siteData";

const navHref: Record<string, string> = {
  Locations: "#locations",
  Living: "#living",
  Units: "#units",
  Community: "#community",
  Contact: "#contact",
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0.96, y: -28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 px-4 py-4 sm:px-6"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-brand-black/10 bg-white/86 px-4 py-3 shadow-[0_12px_36px_rgba(17,17,17,0.08)] backdrop-blur-xl sm:px-5">
        <a
          href="#top"
          className="focus-ring flex items-center gap-2 rounded-full font-display text-2xl font-black leading-none text-brand-black"
          aria-label="UNITS home"
        >
          <span className="grid size-9 place-items-center rounded-full bg-brand-blue text-sm font-black text-white">
            U
          </span>
          UNITS
        </a>

        <nav className="hidden items-center gap-8 text-sm font-bold uppercase tracking-normal text-brand-black/82 lg:flex">
          {navItems.map((item) => (
            <a key={item} className="focus-ring underline-motion rounded-sm" href={navHref[item]}>
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#units"
            className="focus-ring rounded-full bg-brand-orange px-5 py-3 text-sm font-black uppercase text-white transition-colors hover:bg-brand-black"
          >
            Book your Unit
          </a>
        </div>

        <button
          type="button"
          className="focus-ring grid size-11 place-items-center rounded-full bg-brand-black text-white lg:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            initial={{ opacity: 0.96, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-3 max-w-[1440px] rounded-[1.25rem] border border-brand-black/10 bg-white p-3 shadow-unit lg:hidden"
          >
            <div className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={navHref[item]}
                  onClick={() => setIsOpen(false)}
                  className="focus-ring rounded-2xl px-4 py-3 text-base font-black uppercase text-brand-black transition-colors hover:bg-brand-yellow"
                >
                  {item}
                </a>
              ))}
              <a
                href="#units"
                onClick={() => setIsOpen(false)}
                className="focus-ring rounded-2xl bg-brand-blue px-4 py-4 text-center text-base font-black uppercase text-white transition-colors hover:bg-brand-orange"
              >
                Book your Unit
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
