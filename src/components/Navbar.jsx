import { useState } from "react";
import { Menu, X, Sun, Moon, Code2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ darkMode, setDarkMode }) => {

  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50
      bg-white/70 dark:bg-slate-950/70
      backdrop-blur-xl border-b
      border-gray-200 dark:border-white/10"
    >

      <nav className="max-w-7xl mx-auto px-6 lg:px-10
      h-20 flex items-center justify-between">

        {/* Logo */}

        <a
          href="#home"
          className="flex items-center gap-2"
          onClick={() => setIsOpen(false)}
        >
          <Code2
            size={32}
            className="text-cyan-600 dark:text-cyan-400"
          />

          <h2 className="text-2xl font-bold
          text-slate-900 dark:text-white">
            Prince
            <span className="text-cyan-600 dark:text-cyan-400">
              .dev
            </span>
          </h2>
        </a>

        {/* Desktop Navigation */}

        <div className="hidden lg:flex items-center gap-8">

          {navLinks.map((link) => (

            <a
              key={link.name}
              href={link.href}
              className="relative group font-medium
              text-gray-700 dark:text-gray-300
              hover:text-cyan-600 dark:hover:text-cyan-400
              transition duration-300"
            >
              {link.name}

              <span className="absolute -bottom-1 left-0
              h-0.5 w-0 bg-cyan-500
              group-hover:w-full transition-all duration-300">
              </span>

            </a>

          ))}

        </div>

        {/* Right Side Buttons */}

        <div className="flex items-center gap-4">

          {/* Theme Button */}

          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)}
            aria-label={
              darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="p-2.5 rounded-full cursor-pointer
            bg-gray-100 dark:bg-white/10
            hover:bg-gray-200 dark:hover:bg-white/20
            transition-colors duration-300"
          >

            {darkMode ? (
              <Sun size={22} className="text-yellow-400" />
            ) : (
              <Moon size={22} className="text-slate-800" />
            )}

          </motion.button>

          {/* Hire Me Button */}

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden lg:block px-6 py-2.5
            rounded-full font-semibold
            bg-gradient-to-r from-cyan-400 to-blue-400
            text-slate-950 shadow-lg shadow-cyan-500/20
            hover:shadow-cyan-500/40 transition-shadow"
          >
            Hire Me
          </motion.a>

          {/* Mobile Menu Button */}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden cursor-pointer
            text-slate-900 dark:text-white"
          >

            {isOpen ? <X size={28} /> : <Menu size={28} />}

          </button>

        </div>

      </nav>

      {/* Mobile Navigation */}

      <AnimatePresence>

        {isOpen && (

          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden
            bg-white/95 dark:bg-slate-950/95
            border-t border-gray-200 dark:border-white/10"
          >

            <div className="flex flex-col gap-5 px-6 py-6">

              {navLinks.map((link) => (

                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-700 dark:text-gray-300
                  hover:text-cyan-500 font-medium
                  transition duration-300"
                >
                  {link.name}
                </a>

              ))}

              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="bg-cyan-400 text-slate-950
                text-center py-3 rounded-full font-semibold"
              >
                Hire Me
              </a>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.header>
  );
};

export default Navbar;