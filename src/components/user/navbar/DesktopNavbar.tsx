
    import { useState } from "react";
    import { NavLink, Link } from "react-router";

    import {
    Search,
    UserRound,
    Heart,
    ShoppingBag,
    X,
    ArrowRight,
    } from "lucide-react";

    function DesktopNavbar() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    return (
        <>
        <header className="hidden bg-[#FAF8F5] text-[#202020] lg:block">

            <div className="mx-auto flex w-full items-center justify-between px-6 py-5">

            {/* Logo */}
<div>
  <Link
    to="/"
    aria-label="KISZRA - Home"
    className="inline-flex text-3xl font-bold leading-relaxed"
  >
    {"KISZRA".split("").map((letter, index) => (
      <span
        key={index}
        className="inline-block animate-[logoBounce_1.4s_ease-in-out_infinite] text-[#202020]"
        style={{
          animationDelay: `${index * 0.13}s`,
        }}
      >
        {letter}
      </span>
    ))}
  </Link>

  <style>
    {`
      @keyframes logoBounce {
        0%, 100% {
          transform: translateY(0) scale(1);
          color: #A66D70;
        }

        35% {
          transform: translateY(-12px) scale(1.12);
          color: #202020;
        }

        65% {
          transform: translateY(0) scale(0.96);
          color: #A66D70;
        }
      }
    `}
  </style>
</div>

            {/* Navigation */}
            <nav aria-label="Main navigation">
                <ul className="flex items-center gap-6 text-sm font-medium tracking-wider">

                <li>
                    <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? "font-bold text-[#A66D70]" : "nav-link-clr"
                    }
                    >
                    HOME
                    </NavLink>
                </li>

                <li>
                    <NavLink
                    to="/new-arrivals"
                    className={({ isActive }) =>
                        isActive ? "font-bold text-[#A66D70]" : "nav-link-clr"
                    }
                    >
                    NEW ARRIVALS
                    </NavLink>
                </li>

                <li>
                    <NavLink
                    to="/ready-to-wear"
                    className={({ isActive }) =>
                        isActive ? "font-bold text-[#A66D70]" : "nav-link-clr"
                    }
                    >
                    READY TO WEAR
                    </NavLink>
                </li>

                <li>
                    <NavLink
                    to="/tehwaar-e-khaas"
                    className={({ isActive }) =>
                        isActive ? "font-bold text-[#A66D70]" : "nav-link-clr"
                    }
                    >
                    TEHWAAR-E-KHAAS
                    </NavLink>
                </li>

                <li>
                    <NavLink
                    to="/collections"
                    className={({ isActive }) =>
                        isActive ? "font-bold text-[#A66D70]" : "nav-link-clr"
                    }
                    >
                    COLLECTIONS
                    </NavLink>
                </li>

                <li>
                    <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        isActive ? "font-bold text-[#A66D70]" : "nav-link-clr"
                    }
                    >
                    ABOUT
                    </NavLink>
                </li>

                <li>
                    <NavLink
                    to="/sale"
                    className={({ isActive }) =>
                        `font-bold transition-colors ${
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

            {/* Action Icons */}
            <div className="flex items-center gap-5">

                {/* Search Button */}
                <button
                type="button"
                aria-label="Search"
                onClick={() => setIsSearchOpen(true)}
                className="text-[#202020] transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
                >
                <Search size={20} strokeWidth={1.5} />
                </button>

                {/* Account Button */}
                <Link
                to="/login"
                aria-label="My Account"
                className="text-[#202020] transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
                >
                <UserRound size={20} strokeWidth={1.5} />
                </Link>

                {/* Wishlist */}
                <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="text-[#202020] transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
                >
                <Heart size={20} strokeWidth={1.5} />
                </Link>

                {/* Shopping Bag */}
                <Link
                to="/cart"
                aria-label="Shopping Bag"
                className="text-[#202020] transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
                >
                <ShoppingBag size={20} strokeWidth={1.5} />
                </Link>

            </div>

            </div>
        </header>

        {/* Search Overlay */}
        {isSearchOpen && (
            <div
            className="fixed inset-0 z-[100] flex min-h-dvh flex-col bg-[#FAF8F5] text-[#202020]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-heading"
            >

            {/* Search Header */}
            <div className="flex items-center justify-between border-b border-[#E8E3DE] px-6 py-5 sm:px-10">

                <Link
                to="/"
                onClick={() => setIsSearchOpen(false)}
                className="text-2xl font-bold tracking-[-0.06em] text-[#202020]"
                >
                KISZRA
                </Link>

                <button
                type="button"
                aria-label="Close search"
                onClick={() => setIsSearchOpen(false)}
                className="flex size-11 items-center justify-center text-[#202020] transition-colors hover:text-[#A66D70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A66D70]"
                >
                <X size={25} strokeWidth={1.5} />
                </button>

            </div>

            {/* Search Content */}
            <div className="mx-auto w-full max-w-3xl px-6 py-20 sm:px-10 sm:py-28">

                <div className="mb-10 text-center">

                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#A66D70]">
                    Discover KISZRA
                </p>

                <h2
                    id="search-heading"
                    className="text-3xl font-medium tracking-tight sm:text-5xl"
                >
                    What are you{" "}
                    <span className="font-serif italic text-[#A66D70]">
                    looking for?
                    </span>
                </h2>

                </div>

                {/* Search Input */}
                <div className="relative border-b border-[#202020]">

                <Search
                    size={22}
                    strokeWidth={1.5}
                    className="absolute left-0 top-1/2 -translate-y-1/2 text-[#85838A]"
                />

                <input
                    type="search"
                    autoFocus
                    placeholder="Search for products, collections..."
                    aria-label="Search products"
                    className="w-full bg-transparent py-5 pl-9 pr-12 text-sm outline-none placeholder:text-[#A5A1A0] sm:text-base"
                />

                <button
                    type="button"
                    aria-label="Submit search"
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-[#202020] transition-colors hover:text-[#A66D70]"
                >
                    <ArrowRight size={21} strokeWidth={1.5} />
                </button>

                </div>

                {/* Popular Searches */}
                <div className="mt-10">

                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#85838A]">
                    Popular Searches
                </p>

                <div className="flex flex-wrap gap-3">

                    {["New Arrivals", "Ready to Wear", "Collections", "Sale"].map(
                    (item) => (
                        <button
                        key={item}
                        type="button"
                        onClick={() => setIsSearchOpen(false)}
                        className="border border-[#E8E3DE] px-4 py-2.5 text-xs text-[#202020] transition-colors hover:border-[#A66D70] hover:text-[#A66D70]"
                        >
                        {item}
                        </button>
                    )
                    )}

                </div>

                </div>

            </div>

            </div>
        )}
        </>
    );
    }

    export default DesktopNavbar;
