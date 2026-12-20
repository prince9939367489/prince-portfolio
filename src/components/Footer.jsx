import { motion } from "framer-motion";

import {
  Code2,
  Mail,
  MapPin,
  Heart,
  ChevronRight,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

import { services } from "../data/services";

const Footer = ({ setSelectedService }) => {

  const currentYear = new Date().getFullYear();

  const email =
    import.meta.env.VITE_CONTACT_EMAIL;

  const whatsapp =
    import.meta.env.VITE_WHATSAPP_NUMBER;

  const linkedin =
    import.meta.env.VITE_LINKEDIN_URL;

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Me", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const handleServiceClick = (serviceName) => {

    setSelectedService(serviceName);

    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
      });

  };

  return (

    <footer className="relative overflow-hidden
    bg-slate-100 dark:bg-slate-950
    border-t border-gray-200 dark:border-white/10
    transition-colors duration-500">

      {/* Background Glow */}

      <div className="absolute -bottom-40
      -left-40 w-96 h-96 bg-cyan-500/10
      rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}

      <div className="relative z-10 max-w-7xl
      mx-auto px-6 lg:px-10 pt-16 pb-8">

        <div className="grid grid-cols-1
        sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_1.3fr] gap-8">

          {/* Column 1 - Introduction */}

          <div>

            <a
              href="#home"
              className="inline-flex items-center
              gap-2 mb-5"
            >

              <Code2
                size={32}
                className="text-cyan-600
                dark:text-cyan-400"
              />

              <span className="text-2xl font-bold
              text-slate-900 dark:text-white">

                Prince
                <span className="text-cyan-600
                dark:text-cyan-400">
                  .dev
                </span>

              </span>

            </a>

            <p className="text-sm leading-7
            text-slate-600 dark:text-gray-400 mb-6">

              Full Stack Developer and AI enthusiast
              interested in building web applications,
              machine learning solutions and
              data-driven projects.

            </p>

            {/* Social Icons */}

            <div className="flex items-center gap-3">

              <motion.a
                href="https://github.com/prince9939367489"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                whileHover={{ y: -5 }}

                className="p-3 rounded-xl
                bg-white dark:bg-white/10
                text-slate-900 dark:text-white
                hover:text-cyan-500
                dark:hover:text-cyan-400
                shadow-sm transition-colors"
              >

                <FaGithub size={21} />

              </motion.a>

              {linkedin && (

                <motion.a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  whileHover={{ y: -5 }}

                  className="p-3 rounded-xl
                  bg-blue-500/10 text-blue-500"
                >

                  <FaLinkedin size={21} />

                </motion.a>

              )}

              {whatsapp && (

                <motion.a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  whileHover={{ y: -5 }}

                  className="p-3 rounded-xl
                  bg-green-500/10 text-green-500"
                >

                  <FaWhatsapp size={21} />

                </motion.a>

              )}

            </div>

          </div>

          {/* Column 2 - Quick Links */}

          <div>

            <h3 className="text-lg font-semibold
            text-slate-900 dark:text-white mb-6">

              Quick Links

            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <a
                    href={link.href}

                    className="group inline-flex
                    items-center gap-2 text-sm
                    text-slate-600 dark:text-gray-400
                    hover:text-cyan-600
                    dark:hover:text-cyan-400
                    transition-colors"
                  >

                    <ChevronRight
                      size={16}
                      className="text-cyan-500
                      group-hover:translate-x-1
                      transition-transform"
                    />

                    {link.name}

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Column 3 - Services */}

          <div>

            <h3 className="text-lg font-semibold
            text-slate-900 dark:text-white mb-6">

              My Services

            </h3>

            <ul className="space-y-4">

              {services.map((service) => (

                <li key={service.id}>

                  <button
                    type="button"

                    onClick={() =>
                      handleServiceClick(service.title)
                    }

                    className="flex items-start
                    gap-2 text-left text-sm
                    text-slate-600 dark:text-gray-400
                    hover:text-cyan-600
                    dark:hover:text-cyan-400
                    transition-colors"
                  >

                    <ChevronRight
                      size={16}
                      className="text-cyan-500
                      shrink-0 mt-0.5"
                    />

                    {service.title}

                  </button>

                </li>

              ))}

            </ul>

          </div>

          {/* Column 4 - Contact */}

          <div>

            <h3 className="text-lg font-semibold
            text-slate-900 dark:text-white mb-6">

              Get In Touch

            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <MapPin
                  size={20}
                  className="text-cyan-500 shrink-0"
                />

                <span className="text-sm
                text-slate-600 dark:text-gray-400">

                  India · Available Remotely

                </span>

              </div>

              {email && (

                <a
                  href={`mailto:${email}`}

                  className="flex items-start gap-3
                  text-sm text-slate-600
                  dark:text-gray-400
                  hover:text-cyan-500
                  dark:hover:text-cyan-400"
                >

                  <Mail
                    size={20}
                    className="text-cyan-500 shrink-0"
                  />

                  <span className="text-xs xl:text-sm
                  [overflow-wrap:anywhere]">

                    {email}

                  </span>

                </a>

              )}

              <div className="inline-flex
              items-center gap-2 px-3 py-2
              rounded-full bg-emerald-500/10
              border border-emerald-500/20">

                <span className="w-2 h-2
                rounded-full bg-emerald-500
                animate-pulse">
                </span>

                <span className="text-xs font-medium
                text-emerald-700 dark:text-emerald-400">

                  Available for Freelance

                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Divider */}

        <div className="mt-14 pt-8 border-t
        border-gray-300 dark:border-white/10
        flex flex-col md:flex-row
        items-center justify-between
        gap-4 text-center">

          <p className="text-sm
          text-slate-600 dark:text-gray-400">

            © {currentYear} Prince Kumar.
            All rights reserved.

          </p>

          <p className="flex items-center gap-2
          text-sm text-slate-600 dark:text-gray-400">

            Built with

            <Heart
              size={16}
              className="text-red-500 fill-red-500
              animate-pulse"
            />

            using React & Tailwind CSS

          </p>

        </div>

      </div>

    </footer>

  );

};

export default Footer;