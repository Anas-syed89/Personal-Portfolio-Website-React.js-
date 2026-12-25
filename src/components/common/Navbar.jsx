import React, { useRef, useState } from "react";
import { Link } from "react-router";
import ThemeBtn from "../features/ThemeBtn";
import { Menu, X } from "lucide-react";

// Sab nav links ki common classes
const common =
  "text-sm font-medium relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-black transition-all duration-300 min-[400px]:text-base";

function Navbar() {
  const [IsOpen, setIsOpen] = useState(false);
  const [flash, setFlash] = useState(""); // jis link par abhi click hua
  const timer = useRef(null);

  // Click par line aaye, 0.4 sec baad wapas chali jaye
  const handleClick = (path) => {
    setIsOpen(false);
    setFlash(path);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFlash(""), 400);
  };

  const linkClass = (path, textClass) =>
    `${common} ${textClass} ${
      flash === path ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`;

  return (
    <header className="w-full px-3 mb-20 pt-4  sm:px-4 sm:pt-5">
      <nav className="mx-auto max-w-7xl rounded-2xl border border-slate-200 bg-white px-3 py-4 shadow-lg shadow-slate-200/50 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Brand Logo */}
          <a href="#home" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="shrink-0 text-white rounded-lg bg-neutral-900  px-6 py-3  hover:bg-neutral-800 transition-all duration-300 text-xs font-bold tracking-wide shadow-md shadow-gray-600 sm:px-3 sm:text-sm">
              &lt;SAA /&gt;
            </span>

            <span className="font-extrabold tracking-tight text-slate-900 text-sm min-[400px]:text-lg">
              Syed Anas Ali
            </span>
          </a>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsOpen(!IsOpen)}
            type="button"
            className="shrink-0 cursor-pointer rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={IsOpen}
          >
            {IsOpen ? (
              <X size={20} color="#444" className="h-6 w-6" />
            ) : (
              <Menu size={20} color="#444" className="h-6 w-6" />
            )}
          </button>

          {/* Navigation Links */}
          <div
            className={`w-full flex-col items-center gap-5 overflow-hidden transition-all duration-500 ease-in-out lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:justify-center lg:overflow-visible ${
              IsOpen
                ? "flex max-h-96 translate-y-0 py-3 opacity-100"
                : "max-h-0 -translate-y-2 py-0 opacity-0 pointer-events-none lg:pointer-events-auto lg:max-h-none lg:translate-y-0 lg:py-0 lg:opacity-100"
            }`}
          >
            <ul className="flex flex-col items-center gap-3 lg:flex-row lg:gap-7">
              <li>
                <Link
                  onClick={() => handleClick("/")}
                  to={"/"}
                  className={linkClass("/", "text-black")}
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  onClick={() => handleClick("about")}
                  to={"about"}
                  className={linkClass(
                    "about",
                    "text-slate-600 hover:text-black active:text-black",
                  )}
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  onClick={() => handleClick("education")}
                  to={"education"}
                  className={linkClass(
                    "education",
                    "text-slate-600 hover:text-black active:text-black",
                  )}
                >
                  Education
                </Link>
              </li>

              <li>
                <Link
                  onClick={() => handleClick("projects")}
                  to={"projects"}
                  className={linkClass(
                    "projects",
                    "text-slate-600 hover:text-black active:text-black",
                  )}
                >
                  Projects
                </Link>
              </li>

              <li>
                <Link
                  onClick={() => handleClick("skills")}
                  to={"skills"}
                  className={linkClass(
                    "skills",
                    "text-slate-600 hover:text-black active:text-black",
                  )}
                >
                  Skills
                </Link>
              </li>
            </ul>
            <ThemeBtn />
            {/* Contact Button */}
            <Link
              onClick={() => setIsOpen(false)}
              to={"contactMe"}
              className="btn-3d sm:px-6 sm:py-2.5 min-[400px]:text-base active:scale-95"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
