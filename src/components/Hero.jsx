import { useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedin,
  FaReact,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";

import {
  SiMongodb,
  SiTensorflow,
} from "react-icons/si";

import {
  Download,
  ArrowRight,
  ArrowDown,
} from "lucide-react";

import profileImage from "../assets/images/prince.webp";

const resumeAvailable = true;

const technologies = [
  {
    icon: FaReact,
    color: "text-cyan-400",
    position: "top-4 left-4",
    delay: 0,
  },
  {
    icon: FaNodeJs,
    color: "text-green-500",
    position: "top-8 right-0",
    delay: 0.5,
  },
  {
    icon: FaPython,
    color: "text-yellow-400",
    position: "bottom-10 left-0",
    delay: 1,
  },
  {
    icon: SiMongodb,
    color: "text-green-500",
    position: "bottom-4 right-6",
    delay: 1.5,
  },
  {
    icon: SiTensorflow,
    color: "text-orange-500",
    position: "top-1/2 -right-3",
    delay: 2,
  },
];

const Hero = () => {

  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center
      overflow-hidden bg-slate-50 dark:bg-slate-950
      transition-colors duration-500 pt-28 pb-20"
    >

      {/* Background Glow */}

      <div className="absolute top-10 -left-32
      w-96 h-96 bg-cyan-500/15
      rounded-full blur-3xl pointer-events-none">
      </div>

      <div className="absolute bottom-0 right-0
      w-96 h-96 bg-purple-500/15
      rounded-full blur-3xl pointer-events-none">
      </div>

      {/* Main Container */}

      <div className="relative z-10 max-w-7xl
      mx-auto w-full px-6 lg:px-10
      grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side Content */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >

          {/* Availability Badge */}

          <div className="inline-flex items-center gap-2
          px-4 py-2 rounded-full mb-6
          bg-emerald-500/10 border border-emerald-500/30">

            <span className="relative flex h-3 w-3">

              <span className="animate-ping absolute
              inline-flex h-full w-full rounded-full
              bg-emerald-400 opacity-75">
              </span>

              <span className="relative inline-flex
              rounded-full h-3 w-3 bg-emerald-500">
              </span>

            </span>

            <span className="text-sm font-medium
            text-emerald-700 dark:text-emerald-400">

              Available for Freelance Work

            </span>

          </div>

          {/* Introduction */}

          <h2 className="text-xl md:text-2xl font-medium
          text-slate-600 dark:text-gray-300 mb-3">

            Hello, I'm 👋

          </h2>

          {/* Name */}

          <h1 className="text-5xl sm:text-6xl
          xl:text-7xl font-extrabold
          tracking-tight leading-tight
          text-slate-900 dark:text-white">

            Prince{" "}

            <span className="bg-gradient-to-r
            from-cyan-500 via-blue-500 to-purple-500
            bg-clip-text text-transparent">

              Kumar

            </span>

          </h1>

          {/* Typing Animation */}

          <div className="mt-5 min-h-20
          text-2xl md:text-3xl font-semibold
          text-cyan-700 dark:text-cyan-400">

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,

                "MERN Stack Developer",
                2000,

                "AI & ML Enthusiast",
                2000,

                "Data Science Enthusiast",
                2000,

                "Data Analytics Enthusiast",
                2000,

                "Python Developer",
                2000,

                "Freelance Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />

          </div>

          {/* Description */}

          <p className="text-base md:text-lg
          text-slate-600 dark:text-gray-400
          leading-8 max-w-xl mx-auto lg:mx-0">

            I'm a final-semester Computer Engineering
            student at Marwadi University with a passion
            for Full Stack Development, Artificial
            Intelligence, Machine Learning, Data Science
            and Data Analytics. I build web applications
            and explore data to solve practical problems.

          </p>

          {/* Action Buttons */}

          <div className="flex flex-wrap items-center
          justify-center lg:justify-start gap-4 mt-9">

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2
              px-7 py-4 rounded-full font-semibold
              bg-gradient-to-r from-cyan-400 to-blue-400
              text-slate-950 shadow-lg
              shadow-cyan-500/25
              hover:shadow-cyan-500/40 transition-shadow"
            >

              View Projects

              <ArrowRight size={20} />

            </motion.a>

            {resumeAvailable && (

              <motion.a
                href="/Prince_Kumar_Resume.pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2
                px-7 py-4 rounded-full font-semibold
                border border-cyan-500
                text-cyan-700 dark:text-cyan-400
                hover:bg-cyan-500/10 transition-colors"
              >

                <Download size={20} />

                Download CV

              </motion.a>

            )}

          </div>

          {/* Social Media */}

          <div className="flex items-center
          justify-center lg:justify-start gap-5 mt-9">

            <span className="text-slate-600
            dark:text-gray-400 font-medium">

              Find me on

            </span>

            <div className="w-12 h-px
            bg-slate-400">
            </div>

            <motion.a
              href="https://github.com/prince9939367489"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              whileHover={{ y: -5 }}
              className="p-3 rounded-full
              bg-white dark:bg-white/5
              border border-gray-200 dark:border-white/10
              text-slate-900 dark:text-white
              hover:text-cyan-500 dark:hover:text-cyan-400
              shadow-md transition-colors"
            >

              <FaGithub size={25} />

            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/prince-kumar-010134251/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              whileHover={{ y: -5 }}
              className="p-3 rounded-full
              bg-white dark:bg-white/5
              border border-gray-200 dark:border-white/10
              text-blue-700 dark:text-blue-400
              hover:text-cyan-500 dark:hover:text-cyan-400
              shadow-md transition-colors"
            >

              <FaLinkedin size={25} />

            </motion.a>

          </div>

        </motion.div>

        {/* Right Side Profile */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex items-center
          justify-center"
        >

          <div className="relative w-64 h-64
          sm:w-80 sm:h-80
          lg:w-96 lg:h-96">

            {/* Profile Glow */}

            <div className="absolute inset-0
            bg-gradient-to-r from-cyan-500
            to-purple-500 rounded-full
            blur-3xl opacity-25">
            </div>

            {/* Rotating Border */}

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0
              rounded-full border-2 border-dashed
              border-cyan-500/40"
            />

            {/* Profile Image Container */}

            <div className="absolute inset-5
            rounded-full p-1 bg-gradient-to-br
            from-cyan-400 via-blue-500
            to-purple-600 shadow-2xl">

              <div className="w-full h-full
              rounded-full overflow-hidden
              bg-slate-100 dark:bg-slate-900
              flex items-center justify-center">

                {profileImage && !imageError ? (

                  <img
                    src={profileImage}
                    alt="Prince Kumar"
                    onError={() => setImageError(true)}
                    className="w-full h-full
                    object-cover object-center"
                  />

                ) : (

                  <span className="text-7xl md:text-8xl
                  font-bold bg-gradient-to-r
                  from-cyan-500 to-purple-500
                  bg-clip-text text-transparent">

                    PK

                  </span>

                )}

              </div>

            </div>

            {/* Floating Technology Icons */}

            {technologies.map((tech, index) => {

              const Icon = tech.icon;

              return (

                <motion.div
                  key={index}
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: tech.delay,
                    ease: "easeInOut",
                  }}
                  className={`absolute ${tech.position}
                  p-3 md:p-4 rounded-2xl
                  bg-white/90 dark:bg-slate-800/90
                  backdrop-blur-lg
                  border border-gray-200
                  dark:border-white/10
                  shadow-xl`}
                >

                  <Icon
                    className={`text-2xl md:text-3xl
                    ${tech.color}`}
                  />

                </motion.div>

              );

            })}

          </div>

        </motion.div>

      </div>

      {/* Scroll Down Indicator */}

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        className="absolute bottom-6 left-1/2
        -translate-x-1/2 text-cyan-600
        dark:text-cyan-400"
      >

        <ArrowDown size={26} />

      </motion.a>

    </section>
  );
};

export default Hero;