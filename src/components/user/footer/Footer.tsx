import { Link } from "react-router";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import Newsletter from "./Newsletter";

function Footer() {
  const shoppingLinks = [
    { name: "New Arrivals", path: "/new-arrivals" },
    { name: "Ready to Wear", path: "/ready-to-wear" },
    { name: "Tehwaar-e-Khaas", path: "/tehwaar-e-khaas" },
    { name: "Collections", path: "/collections" },
    { name: "Sale", path: "/sale" },
  ];

  const exploreLinks = [
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="bg-[#202020] text-[#FAF8F5]">
      {/* Main Footer */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-5 py-10 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-12">

        {/* Brand Section */}
        <div>
          <Link
            to="/"
            aria-label="KISZARA Home"
            className="inline-block text-2xl font-bold tracking-wider transition-colors hover:text-[#A66D70]"
          >
            KISZARA
          </Link>

          <p className="mt-3 max-w-xs text-sm leading-6 text-[#C7C2BE]">
            Discover timeless styles and thoughtfully curated fashion
            designed to make every moment feel special.
          </p>

          <Link
            to="/about"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#FAF8F5] transition-colors hover:text-[#A66D70]"
          >
            Discover our story
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Shopping Links */}
        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-widest">
            SHOP
          </h3>

          <ul className="flex flex-col gap-3">
            {shoppingLinks.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="text-sm text-[#C7C2BE] transition-colors hover:text-[#A66D70]"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore Links */}
        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-widest">
            EXPLORE
          </h3>

          <ul className="flex flex-col gap-3">
            {exploreLinks.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="text-sm text-[#C7C2BE] transition-colors hover:text-[#A66D70]"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Section */}
        <div>
          <Newsletter />

          <Link
            to="/contact"
            className="group mt-4 inline-flex items-center gap-3 text-sm font-medium transition-colors hover:text-[#A66D70]"
          >
            Get in touch

            <MoveUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-5 py-4 text-center sm:px-8 md:flex-row md:text-left">
          <p className="text-xs text-[#C7C2BE]">
            © {new Date().getFullYear()} KISZARA. All rights reserved.
          </p>

          <Link
            to="/"
            className="text-xs tracking-widest text-[#C7C2BE] transition-colors hover:text-[#A66D70]"
          >
            MADE WITH CARE
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;