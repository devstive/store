
import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { ArrowUpRight, MoveUpRight } from "lucide-react";

function Footer() {
  const [email, setEmail] = useState("");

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

  const handleNewsletterSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    // Backend API integration will be added later.
    console.log("Newsletter email:", email);
    setEmail("");
  };

  return (
    <footer className="bg-[#202020] text-[#FAF8F5]">

      {/* Main Footer */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">

        {/* Brand Section */}
        <div>
          <Link
            to="/"
            aria-label="KISZARA Home"
            className="inline-block text-3xl font-bold tracking-wider transition-colors hover:text-[#A66D70]"
          >
            KISZARA
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-[#C7C2BE]">
            Discover timeless styles and thoughtfully curated fashion
            designed to make every moment feel special.
          </p>

          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#FAF8F5] transition-colors hover:text-[#A66D70]"
          >
            Discover our story
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Shopping Links */}
        <div>
          <h3 className="mb-6 text-sm font-semibold tracking-widest">
            SHOP
          </h3>

          <ul className="flex flex-col gap-4">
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
          <h3 className="mb-6 text-sm font-semibold tracking-widest">
            EXPLORE
          </h3>

          <ul className="flex flex-col gap-4">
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
          <h3 className="mb-4 text-sm font-semibold tracking-widest">
            JOIN OUR NEWSLETTER
          </h3>

          <p className="mb-6 text-sm leading-7 text-[#C7C2BE]">
            Subscribe to receive updates about new arrivals,
            collections and exclusive offers.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="flex w-full items-center border-b border-[#A66D70] pb-3"
          >
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              autoComplete="email"
              required
              className="min-w-0 flex-1 bg-transparent text-sm text-[#FAF8F5] outline-none placeholder:text-[#85838A]"
            />

            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="shrink-0 text-[#FAF8F5] transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
            >
              <ArrowUpRight size={20} />
            </button>
          </form>

          <p className="mt-4 text-xs leading-6 text-[#85838A]">
            By subscribing, you agree to receive updates from KISZARA.
          </p>

          <Link
            to="/contact"
            className="group mt-7 inline-flex items-center gap-3 text-sm font-medium transition-colors hover:text-[#A66D70]"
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
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:px-8 md:flex-row md:text-left">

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
