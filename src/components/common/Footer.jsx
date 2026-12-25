import React from "react";
import Btn from "../features/Btn";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const services = [
  "Web Development",
  "React Development",
  "Responsive Design",
  "Frontend Development",
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="px-3 pb-6 pt-12 sm:px-4 sm:pt-16">
      <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 px-5 py-10 sm:px-10 sm:py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2 lg:col-span-5">
            <a href="#home" className="mb-5 inline-flex items-center gap-3">
              <span className="rounded-lg bg-neutral-900 px-3 py-2 text-base font-bold tracking-wide text-white shadow-md shadow-gray-600 sm:text-lg">
                &lt;SAA /&gt;
              </span>

              <span className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                Syed Anas Ali
              </span>
            </a>

            <p className="max-w-sm leading-7 text-slate-600">
              A passionate Frontend Developer who loves building beautiful and
              functional web experiences.
            </p>
          </div>

          {/* Services */}
          <div className="border-t border-slate-200 pt-8 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-2">
            <h3 className="mb-5 text-lg font-bold text-slate-900">Services</h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-2 text-slate-600"
                >
                  <span className="text-blue-600">›</span>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Let's Connect */}
          <div className="border-t border-slate-200 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-2">
            <h3 className="mb-5 text-lg font-bold text-slate-900">
              Let's Connect!
            </h3>

            <p className="mb-6 leading-7 text-slate-600">
              Have a project in mind? Let's work together and create something
              amazing.
            </p>

            <Btn
              as="a"
              href="mailto:syedanas4507@gmail.com"
              icon={<ArrowUpRight size={18} />}
            >
              Get In Touch
            </Btn>

            <p className="mt-6 text-sm font-medium italic text-blue-600">
              Let's build something great!
            </p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mx-5 border-t border-slate-200 sm:mx-10">
          <div className="flex flex-col items-center justify-between gap-5 py-6 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-slate-600">
              © {currentYear}{" "}
              <span className="font-bold text-slate-900">Syed Anas Ali.</span>{" "}
              All rights reserved.
            </p>

            <p className="text-sm text-slate-600">
              Built with <span className="text-red-500">♥</span> using{" "}
              <span className="font-semibold text-slate-900">
                React & Tailwind CSS
              </span>
            </p>

            <Btn
              onClick={scrollToTop}
              icon={<ArrowUp size={20} />}
              aria-label="Back to top"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
