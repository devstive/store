
import { Search, Menu, X, UserRound, ArrowRight } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { FormEvent } from "react";

function MobileNavbar() {
const [isLogoFlipped, setIsLogoFlipped] = useState(false);

useEffect(() => {
  const interval = setInterval(() => {
    setIsLogoFlipped((prev) => !prev);
  }, 2800);

  return () => clearInterval(interval);
}, []);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  // Search submit
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    setIsSearchOpen(false);
    setSearchQuery("");

    navigate(`/search?query=${encodeURIComponent(query)}`);
  };

  // Popular searches
  const handlePopularSearch = (item: string) => {
    setIsSearchOpen(false);
    navigate(`/search?query=${encodeURIComponent(item)}`);
  };

  return (
    <div className="w-full bg-[#FAF8F5] text-[#202020] lg:hidden">

      {/* Mobile Header */}
      <div className="flex w-full items-center justify-between gap-4 px-4 py-4 sm:px-5">

        {/* Logo */}
{/* Animated Logo */}
<div className="h-[60px] w-[180px] shrink-0 [perspective:1000px]">
  <motion.div
    animate={{
      rotateY: isLogoFlipped ? 180 : 0,
      rotateX: isLogoFlipped ? 8 : 0,
      scale: isLogoFlipped ? 1.03 : 1,
    }}
    transition={{
      duration: 1.4,
      ease: [0.7, 0, 0.2, 1],
    }}
    style={{ transformStyle: "preserve-3d" }}
    className="relative h-full w-full"
  >
    {/* Front - Bouncing Text */}
    <Link
      to="/"
      aria-label="KISZRA - Home"
      className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden]"
    >
      <span className="flex whitespace-nowrap text-3xl font-bold">
        {"KISZRA".split("").map((letter, index) => (
          <motion.span
            key={index}
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.1, 0.96, 1],
              color: ["#A66D70", "#202020", "#A66D70"],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              delay: index * 0.13,
              ease: "easeInOut",
            }}
            className="inline-block"
          >
            {letter}
          </motion.span>
        ))}
      </span>
    </Link>

    {/* Back - Logo Image */}
    <Link
      to="/"
      aria-label="KISZRA - Home"
      className="absolute inset-0 flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden]"
    >
      <motion.img
        src="/kiszra-logo-4k.png"
        alt="KISZRA"
        draggable="false"
        animate={{
          y: [0, -3, 0],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="h-full w-full object-contain"
      />
    </Link>
  </motion.div>
</div>
        {/* Action Buttons */}
        <div className="flex shrink-0 items-center gap-4">

          {/* Search Button */}
          <button
            type="button"
            aria-label="Search"
            onClick={() => {
              setIsMenuOpen(false);
              setIsSearchOpen(true);
            }}
            className="transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>

          {/* User Account */}
          <Link
            to="/login"
            aria-label="My Account"
            className="transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
          >
            <UserRound size={20} strokeWidth={1.5} />
          </Link>

          {/* Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
          >
            {isMenuOpen ? (
              <X size={22} strokeWidth={1.5} />
            ) : (
              <Menu size={22} strokeWidth={1.5} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E8E3DE]"
        >
          <ul className="flex flex-col gap-5 px-4 py-6 text-sm font-medium tracking-wider sm:px-5">

            <li>
              <NavLink
                to="/"
                end
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex min-h-11 items-center font-bold text-[#A66D70]"
                    : "nav-link-clr flex min-h-11 items-center"
                }
              >
                HOME
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/new-arrivals"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex min-h-11 items-center font-bold text-[#A66D70]"
                    : "nav-link-clr flex min-h-11 items-center"
                }
              >
                NEW ARRIVALS
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/ready-to-wear"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex min-h-11 items-center font-bold text-[#A66D70]"
                    : "nav-link-clr flex min-h-11 items-center"
                }
              >
                READY TO WEAR
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/tehwaar-e-khaas"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex min-h-11 items-center font-bold text-[#A66D70]"
                    : "nav-link-clr flex min-h-11 items-center"
                }
              >
                TEHWAAR-E-KHAAS
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/collections"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex min-h-11 items-center font-bold text-[#A66D70]"
                    : "nav-link-clr flex min-h-11 items-center"
                }
              >
                COLLECTIONS
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "flex min-h-11 items-center font-bold text-[#A66D70]"
                    : "nav-link-clr flex min-h-11 items-center"
                }
              >
                ABOUT
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/sale"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center font-bold transition-colors ${
                    isActive
                      ? "text-[#A66D70]"
                      : "text-[#A66D70] hover:text-[#202020]"
                  }`
                }
              >
                SALE
              </NavLink>
            </li>

          </ul>
        </nav>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[100] flex min-h-dvh flex-col bg-[#FAF8F5] text-[#202020]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-heading"
        >

          {/* Search Header */}
          <div className="flex items-center justify-between border-b border-[#E8E3DE] px-5 py-5">

            <Link
              to="/"
              onClick={() => setIsSearchOpen(false)}
              className="text-2xl font-bold"
            >
              KISZRA
            </Link>

            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
            >
              <X size={24} strokeWidth={1.5} />
            </button>

          </div>

          {/* Search Content */}
          <div className="mx-auto w-full max-w-3xl px-5 py-12 sm:py-16">

            <h2
              id="search-heading"
              className="mb-8 text-2xl font-semibold sm:text-3xl"
            >
              What are you looking for?
            </h2>

            {/* Search Form */}
            <form
              onSubmit={handleSearch}
              className="flex items-center gap-3 border-b border-[#A66D70] pb-4"
            >
              <Search size={22} strokeWidth={1.5} />

              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products, collections..."
                aria-label="Search products"
                className="w-full bg-transparent text-base outline-none placeholder:text-[#85838A]"
              />

              <button
                type="submit"
                aria-label="Submit search"
                className="shrink-0 transition-colors hover:text-[#A66D70]"
              >
                <ArrowRight size={21} strokeWidth={1.5} />
              </button>
            </form>

            {/* Popular Searches */}
            <div className="mt-10">

              <p className="mb-5 text-xs font-semibold tracking-widest text-[#85838A]">
                POPULAR SEARCHES
              </p>

              <div className="flex flex-wrap gap-3">

                {[
                  "New Arrivals",
                  "Ready to Wear",
                  "Collections",
                  "Sale",
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handlePopularSearch(item)}
                    className="rounded-full border border-[#E8E3DE] px-4 py-2 text-sm transition-colors hover:border-[#A66D70] hover:text-[#A66D70]"
                  >
                    {item}
                  </button>
                ))}

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default MobileNavbar;
