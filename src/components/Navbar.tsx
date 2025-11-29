import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import Logo from "../assets/AA.png"

export default function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [shadow, setShadow] = useState(false);
  const [hideNav, setHideNav] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setShadow(current > 10);

      if (current > lastScroll && current > 70) {
        setHideNav(true);
      } else {
        setHideNav(false);
      }
      setLastScroll(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <nav
      className={`
        fixed w-full z-50 backdrop-blur bg-white/70 dark:bg-gray-900/70
        transition-all duration-300 border-b dark:border-gray-800
        ${shadow ? "shadow-lg" : ""}
        ${hideNav ? "-top-24" : "top-0"}
      `} 
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO IMAGE */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={Logo}
            alt="Aero Alterix Logo"
            className="w-10 h-10 object-contain drop-shadow-sm"
          />
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
            Aero Alterix
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-lg font-medium">

          <li>
            <Link
              to="/"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600"
            >
              Home
            </Link>
          </li>

          {/* COMPANY DROPDOWN */}
          <li
            onMouseEnter={() => setDropdown("company")}
            onMouseLeave={() => setDropdown(null)}
            className="relative cursor-pointer"
          >
            <div className="flex items-center gap-1 text-gray-700 dark:text-gray-300 hover:text-blue-600">
              Company <ChevronDown size={18} />
            </div>

            <AnimatePresence>
              {dropdown === "company" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-8 left-0 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-3 border dark:border-gray-700"
                >
                  <Link className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" to="/about">
                    About Us
                  </Link>

                  <Link className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" to="/services">
                    Services
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          {/* RESOURCES DROPDOWN */}
          <li
            onMouseEnter={() => setDropdown("resources")}
            onMouseLeave={() => setDropdown(null)}
            className="relative cursor-pointer"
          >
            <div className="flex items-center gap-1 text-gray-700 dark:text-gray-300 hover:text-blue-600">
              Resources <ChevronDown size={18} />
            </div>

            <AnimatePresence>
              {dropdown === "resources" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-8 left-0 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-3 border dark:border-gray-700"
                >
                  <Link className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" to="/blog">
                    Blog & News
                  </Link>

                  <Link className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700" to="/projects">
                    Projects Portfolio
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </li>

          <li>
            <Link
              to="/contact"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600"
            >
              Contact
            </Link>
          </li>

          {/* THEME TOGGLE DESKTOP */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </ul>

        {/* MOBILE BUTTON */}
        <button onClick={() => setMobile(!mobile)} className="md:hidden">
          {mobile ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white dark:bg-gray-900 shadow-xl border-t dark:border-gray-800"
          >
            <ul className="px-6 py-4 space-y-4 text-lg text-gray-700 dark:text-gray-300">

              <li>
                <Link to="/" onClick={() => setMobile(false)}>Home</Link>
              </li>

              {/* MOBILE ACCORDION: COMPANY */}
              <li>
                <button
                  className="w-full flex justify-between items-center"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "company" ? null : "company")
                  }
                >
                  Company <ChevronRight size={18} />
                </button>

                <AnimatePresence>
                  {openAccordion === "company" && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="pl-4 mt-2 flex flex-col gap-2 text-base"
                    >
                      <Link to="/about" onClick={() => setMobile(false)}>About Us</Link>
                      <Link to="/services" onClick={() => setMobile(false)}>Services</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {/* MOBILE ACCORDION: RESOURCES */}
              <li>
                <button
                  className="w-full flex justify-between items-center"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "resources" ? null : "resources")
                  }
                >
                  Resources <ChevronRight size={18} />
                </button>

                <AnimatePresence>
                  {openAccordion === "resources" && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="pl-4 mt-2 flex flex-col gap-2 text-base"
                    >
                      <Link to="/blog" onClick={() => setMobile(false)}>Blog</Link>
                      <Link to="/projects" onClick={() => setMobile(false)}>Projects</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link to="/contact" onClick={() => setMobile(false)}>Contact</Link>
              </li>

              {/* THEME TOGGLE MOBILE */}
              <button
                onClick={toggleTheme}
                className="w-full text-left py-2 border-t pt-4 dark:border-gray-700"
              >
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </button>

            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}  