import { useState, useEffect } from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import { ArrowUp } from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

const FloatingButtons = () => {

  const [showTopButton, setShowTopButton] =
    useState(false);

  const whatsapp =
    import.meta.env.VITE_WHATSAPP_NUMBER;

  // Detect Scroll Position

  useEffect(() => {

    const handleScroll = () => {

      setShowTopButton(window.scrollY > 400);

    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };

  }, []);

  // Scroll to Top

  const scrollToTop = () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  // WhatsApp Default Message

  const message =
    "Hello Prince, I visited your portfolio and would like to discuss a project.";

  return (

    <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-5
    md:right-8
    z-40 flex flex-col items-center gap-4">

      {/* Back to Top Button */}

      <AnimatePresence>

        {showTopButton && (

          <motion.button

            type="button"

            onClick={scrollToTop}

            aria-label="Back to top"

            title="Back to top"

            initial={{
              opacity: 0,
              scale: 0,
              y: 20,
            }}

            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              scale: 0,
              y: 20,
            }}

            whileHover={{
              scale: 1.1,
            }}

            whileTap={{
              scale: 0.9,
            }}

            className="w-12 h-12
            flex items-center justify-center
            rounded-full bg-gradient-to-r
            from-cyan-400 to-blue-500
            text-slate-950 shadow-lg
            shadow-cyan-500/30"
          >

            <ArrowUp size={24} />

          </motion.button>

        )}

      </AnimatePresence>

      {/* Floating WhatsApp Button */}

      {whatsapp && (

        <motion.a

          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}

          target="_blank"

          rel="noopener noreferrer"

          aria-label="Chat on WhatsApp"

          title="Chat on WhatsApp"

          initial={{
            opacity: 0,
            scale: 0,
          }}

          animate={{
            opacity: 1,
            scale: 1,
          }}

          transition={{
            delay: 0.4,
          }}

          whileHover={{
            scale: 1.1,
          }}

          whileTap={{
            scale: 0.9,
          }}

          className="relative w-14 h-14
          flex items-center justify-center
          rounded-full bg-green-600
          text-white shadow-xl
          shadow-green-500/30"
        >

          <span className="absolute inset-0
          rounded-full bg-green-500
          motion-safe:animate-ping opacity-20">
          </span>

          <FaWhatsapp
            size={32}
            className="relative z-10"
          />

        </motion.a>

      )}

    </div>

  );

};

export default FloatingButtons;