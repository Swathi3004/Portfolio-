import React from "react";
import { Moon, Sun } from "lucide-react";

const Navbar = ({ darkMode, setDarkMode }) => {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        darkMode
          ? "bg-black text-white border-gray-800"
          : "bg-white text-black border-gray-200 shadow-sm"
      }`}
    >
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold ${
                darkMode
                  ? "border-indigo-600 text-cyan-400"
                  : "border-indigo-500 text-indigo-600"
              }`}
            >
              SN
            </div>

            <h1 className="text-xl font-semibold">
              Swathi Nirmal
            </h1>
          </a>

          {/* Nav Links */}
          <ul
            className={`hidden md:flex items-center gap-10 font-medium ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-indigo-600 transition"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Buttons */}
          <div className="flex items-center gap-4">

            {/* Resume Button */}
            <a
              href="/SwathiSFD.pdf"
              download
              className="bg-[#7B84FF] text-white font-semibold px-6 py-3 rounded-xl hover:bg-indigo-600 transition"
            >
              Get My Resume
            </a>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition ${
                darkMode
                  ? "border border-gray-700 hover:border-cyan-400"
                  : "border border-gray-300 hover:border-indigo-500"
              }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

          </div>
        </div>
    </nav>
  );
};

export default Navbar;
