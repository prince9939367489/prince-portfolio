import { useState } from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  skills,
  categories,
} from "../data/skills";

const Skills = () => {

  const [activeCategory, setActiveCategory] =
    useState("All");

  // Filter skills according to category

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter(
          (skill) => skill.category === activeCategory
        );

  return (

    <section
      id="skills"
      className="relative py-24 overflow-hidden
      bg-slate-50 dark:bg-slate-950
      transition-colors duration-500"
    >

      {/* Background Glow */}

      <div
        className="absolute top-0 left-0
        w-96 h-96 bg-cyan-500/10
        rounded-full blur-3xl pointer-events-none"
      />

      <div
        className="absolute bottom-0 right-0
        w-96 h-96 bg-purple-500/10
        rounded-full blur-3xl pointer-events-none"
      />

      {/* Main Container */}

      <div className="relative z-10 max-w-7xl
      mx-auto px-6 lg:px-10">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >

          <p className="text-cyan-700
          dark:text-cyan-400 text-sm
          uppercase tracking-[4px]
          font-semibold mb-3">

            My Tech Stack

          </p>

          <h2 className="text-4xl md:text-5xl
          font-bold text-slate-900
          dark:text-white">

            Technical{" "}

            <span className="bg-gradient-to-r
            from-cyan-500 via-blue-500
            to-purple-500 bg-clip-text
            text-transparent">

              Skills

            </span>

          </h2>

          <div className="w-24 h-1 mt-5 mx-auto
          bg-gradient-to-r from-cyan-500
          to-purple-500 rounded-full">
          </div>

          <p className="mt-6 max-w-3xl mx-auto
text-slate-600 dark:text-gray-400
leading-7">

  My technical interests span Full Stack Web
  Development, Artificial Intelligence, Machine
  Learning, Data Science and Data Analytics.
  I enjoy building applications and turning
  data into meaningful insights.

</p>

        </motion.div>

        {/* Category Filter Buttons */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center
          items-center gap-3 mb-14"
        >

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`relative px-5 py-2.5
              rounded-full font-medium text-sm
              md:text-base transition-all duration-300
              cursor-pointer border

              ${
                activeCategory === category

                  ? `bg-gradient-to-r
                     from-cyan-400 to-blue-400
                     text-slate-950 border-transparent
                     shadow-lg shadow-cyan-500/20`

                  : `bg-white dark:bg-white/5
                     text-slate-700 dark:text-gray-300
                     border-gray-200 dark:border-white/10
                     hover:border-cyan-500
                     dark:hover:border-cyan-400
                     hover:text-cyan-600
                     dark:hover:text-cyan-400`
              }`}
            >

              {category}

            </button>

          ))}

        </motion.div>
        {/* Dynamic Skills Counter */}

<motion.div
  key={activeCategory}
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
  className="flex items-center
  justify-center gap-3 mb-8"
>

  <span className="h-px w-12
  bg-gradient-to-r from-transparent
  to-cyan-500">
  </span>

  <p
    aria-live="polite"
    className="text-sm font-medium
    text-slate-600 dark:text-gray-400"
  >

    Showing{" "}

    <span className="text-cyan-600
    dark:text-cyan-400 font-bold">

      {filteredSkills.length}

    </span>

    {" "}of{" "}

    <span className="font-bold
    text-slate-900 dark:text-white">

      {skills.length}

    </span>

    {" "}Skills & Technologies

  </p>

  <span className="h-px w-12
  bg-gradient-to-l from-transparent
  to-cyan-500">
  </span>

</motion.div>

        {/* Skills Grid */}

        <motion.div
          layout
          className="grid grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          xl:grid-cols-6
          gap-5 md:gap-6"
        >

          <AnimatePresence mode="popLayout">

            {filteredSkills.map((skill) => {

              const Icon = skill.icon;

              return (

                <motion.div
                  layout
                  key={skill.name}

                  initial={{
                    opacity: 0,
                    scale: 0.8,
                    y: 20,
                  }}

                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}

                  exit={{
                    opacity: 0,
                    scale: 0.8,
                  }}

                  whileHover={{
                    y: -10,
                    scale: 1.04,
                    boxShadow:
                      `0 12px 35px ${skill.color}35`,
                    borderColor: skill.color,
                  }}

                  transition={{
                    duration: 0.3,
                  }}

                  className="relative group
                  flex flex-col items-center
                  justify-center text-center
                  p-5 md:p-7 rounded-2xl
                  bg-white/80 dark:bg-white/5
                  backdrop-blur-xl
                  border border-gray-200
                  dark:border-white/10
                  shadow-sm overflow-hidden"
                >

                  {/* Background Hover Effect */}

                  <div
                    className="absolute inset-0
                    opacity-0 group-hover:opacity-10
                    transition-opacity duration-300"

                    style={{
                      backgroundColor: skill.color,
                    }}
                  />

                  {/* Technology Icon */}

                  <motion.div
                    whileHover={{
                      rotate: [0, -10, 10, 0],
                      scale: 1.15,
                    }}

                    transition={{
                      duration: 0.4,
                    }}

                    className="relative z-10 mb-5"
                  >

                    <Icon
                      className="text-5xl md:text-6xl"

                      style={{
                        color: skill.color,
                      }}
                    />

                  </motion.div>

                  {/* Skill Name */}

                  <h3 className="relative z-10
                  text-sm md:text-base
                  font-semibold text-slate-900
                  dark:text-white">

                    {skill.name}

                  </h3>

                  {/* Skill Category */}

                  <p className="relative z-10
                  mt-2 text-xs text-slate-500
                  dark:text-gray-400">

                    {skill.category}

                  </p>

                  {/* Bottom Animated Line */}

                  <div
                    className="absolute bottom-0
                    left-0 h-1 w-0
                    group-hover:w-full
                    transition-all duration-500"

                    style={{
                      backgroundColor: skill.color,
                    }}
                  />

                </motion.div>

              );

            })}

          </AnimatePresence>

        </motion.div>

        {/* Bottom Description */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >

          <p className="text-slate-600
          dark:text-gray-400 text-sm md:text-base">

            Always learning and exploring new
            technologies.

          </p>

        </motion.div>

      </div>

    </section>

  );

};

export default Skills;