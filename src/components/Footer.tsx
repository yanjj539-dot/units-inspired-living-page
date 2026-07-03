import { footerLinks, navItems } from "../data/siteData";

const navHref: Record<string, string> = {
  Locations: "#locations",
  Living: "#living",
  Units: "#units",
  Community: "#community",
  Contact: "#contact",
};

export function Footer() {
  return (
    <footer className="bg-brand-black px-4 py-12 text-white sm:px-6">
      <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-[1.2fr_2fr]">
        <div>
          <a href="#top" className="focus-ring inline-flex rounded-sm font-display text-5xl font-black leading-none">
            UNITS
          </a>
          <p className="mt-4 max-w-sm text-sm font-semibold leading-relaxed text-white/62">
            An original front-end concept inspired by bold modular living brands, built for modern student communities.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="text-sm font-black uppercase text-brand-yellow">Explore</h2>
            <ul className="mt-4 grid gap-3">
              {navItems.map((item) => (
                <li key={item}>
                  <a className="focus-ring underline-motion rounded-sm text-sm font-bold text-white/78" href={navHref[item]}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase text-brand-yellow">Social</h2>
            <ul className="mt-4 grid gap-3">
              {footerLinks.slice(3).map((item) => (
                <li key={item}>
                  <a className="focus-ring underline-motion rounded-sm text-sm font-bold text-white/78" href="#contact">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase text-brand-yellow">Legal</h2>
            <ul className="mt-4 grid gap-3">
              {footerLinks.slice(0, 3).map((item) => (
                <li key={item}>
                  <a className="focus-ring underline-motion rounded-sm text-sm font-bold text-white/78" href="#contact">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1440px] flex-col gap-3 border-t border-white/16 pt-6 text-xs font-bold uppercase text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 UNITS concept. All rights reserved.</p>
        <p>Made as a responsive React prototype.</p>
      </div>
    </footer>
  );
}
