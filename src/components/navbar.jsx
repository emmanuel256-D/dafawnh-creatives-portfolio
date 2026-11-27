
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Services", path: "/services" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-[#FAFAFA]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-10">

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center"
        >
          <img
            src="/images/logo.png"
            alt="Dafawnh Creatives"
            className="h-12 w-auto object-contain"
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-red-500"
                    : "text-gray-600 hover:text-black"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/services"
          state={{ openContact: true }}
          onClick={() => setMenuOpen(false)}
          className="hidden items-center gap-2 font-semibold md:flex"
        >
          Let's talk
          <ArrowUpRight size={16} />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="text-[#0A0A0A] md:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-neutral-200 bg-[#FAFAFA] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-base ${
                    isActive
                      ? "font-semibold text-red-500"
                      : "text-gray-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/services"
              state={{ openContact: true }}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between bg-[#0A0A0A] px-5 py-3 text-sm font-medium text-white transition hover:bg-red-500"
            >
              Let's talk
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
