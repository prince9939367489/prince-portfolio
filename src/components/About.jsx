import { motion } from "framer-motion";

import {
  GraduationCap,
  MapPin,
  Briefcase,
  University,
  ArrowRight,
  Monitor,
  Award,
} from "lucide-react";

const About = () => {

  const education = [
    {
      title: "B.Tech in Computer Engineering",
      institution: "Marwadi University",
      location: "Rajkot, Gujarat",
      duration: "Final Semester",
      description:
        "Studying computer engineering with a focus on full-stack development, artificial intelligence, machine learning and deep learning.",
      icon: GraduationCap,
    },

    {
      title: "ADCA",
      institution: "Advanced Diploma in Computer Applications",
      duration: "1 Year • Completed",
      description:
        "Completed a one-year diploma in computer applications.",
      icon: Monitor,
    },

    {
      title: "KYC Course",
      institution: "Certificate Course",
      duration: "3 Months • Completed",
      description:
        "Completed a three-month KYC course.",
      icon: Award,
    },
  ];

  const personalInfo = [
    {
      icon: MapPin,
      title: "Hometown",
      value: "Siwan, Bihar",
    },

    {
      icon: University,
      title: "University",
      value: "Marwadi University",
    },

    {
      icon: GraduationCap,
      title: "Degree",
      value: "B.Tech Computer Engineering",
    },

    {
      icon: Briefcase,
      title: "Availability",
      value: "Remote & Freelance Work",
    },
  ];

  return (

    <section
      id="about"
      className="relative py-24 overflow-hidden
      bg-white dark:bg-slate-900
      transition-colors duration-500"
    >

      {/* Background Effects */}

      <div
        className="absolute top-20 -right-32
        w-96 h-96 rounded-full
        bg-cyan-500/10 blur-3xl
        pointer-events-none"
      />

      <div
        className="absolute bottom-0 -left-32
        w-96 h-96 rounded-full
        bg-purple-500/10 blur-3xl
        pointer-events-none"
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
          className="text-center mb-16"
        >

          <p className="text-cyan-700
          dark:text-cyan-400
          font-semibold uppercase
          tracking-[4px] mb-3 text-sm">

            Get To Know Me

          </p>

          <h2 className="text-4xl md:text-5xl
          font-bold text-slate-900 dark:text-white">

            About{" "}

            <span className="bg-gradient-to-r
            from-cyan-500 to-purple-500
            bg-clip-text text-transparent">

              Me

            </span>

          </h2>

          <div className="w-24 h-1 mx-auto mt-5
          bg-gradient-to-r from-cyan-500
          to-purple-500 rounded-full">
          </div>

        </motion.div>

        {/* Two Column Layout */}

        <div className="grid lg:grid-cols-2
        gap-16 items-start">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <h3 className="text-2xl md:text-3xl
            font-bold text-slate-900
            dark:text-white mb-6">

              Hi, I'm{" "}

              <span className="text-cyan-600
              dark:text-cyan-400">

                Prince Kumar

              </span>

            </h3>

            {/* Introduction */}

            <p className="text-slate-600
            dark:text-gray-400
            leading-8 mb-5 text-base">

              I'm a final-semester B.Tech Computer
              Engineering student at Marwadi University,
              Rajkot, Gujarat, originally from
              Siwan, Bihar.

            </p>

            <p className="text-slate-600
            dark:text-gray-400
            leading-8 mb-5 text-base">

              My technical interests include Full Stack
              Web Development, Artificial Intelligence,
              Machine Learning, Deep Learning, Data Science
              and Data Analytics. I enjoy working with
              Python, building MERN Stack applications,
              exploring datasets and developing intelligent
              solutions for real-world problems.

            </p>

            <p className="text-slate-600
            dark:text-gray-400
            leading-8 mb-5 text-base">

              My projects include an AI-powered resume
              screening system, an e-learning platform
              and a responsive travel website. These
              projects have helped me develop practical
              skills in frontend development, backend
              APIs and data processing.

            </p>

            <p className="text-slate-600
            dark:text-gray-400
            leading-8 mb-8 text-base">

              I'm currently available for freelance
              projects, remote internships and
              opportunities to collaborate with
              businesses and development teams.

            </p>

            {/* Personal Information Cards */}

            <div className="grid sm:grid-cols-2
            gap-4 mb-9">

              {personalInfo.map((info) => {

                const Icon = info.icon;

                return (

                  <motion.div
                    key={info.title}
                    whileHover={{ y: -5 }}
                    className="flex items-center gap-4
                    p-4 rounded-2xl
                    bg-slate-50 dark:bg-white/5
                    backdrop-blur-lg
                    border border-gray-200
                    dark:border-white/10
                    hover:border-cyan-500
                    dark:hover:border-cyan-400
                    transition-colors duration-300"
                  >

                    <div className="p-3 rounded-xl
                    bg-cyan-500/10 shrink-0">

                      <Icon
                        size={23}
                        className="text-cyan-600
                        dark:text-cyan-400"
                      />

                    </div>

                    <div>

                      <p className="text-xs
                      text-gray-500 dark:text-gray-400
                      mb-1">

                        {info.title}

                      </p>

                      <p className="text-sm font-semibold
                      text-slate-900 dark:text-white">

                        {info.value}

                      </p>

                    </div>

                  </motion.div>

                );

              })}

            </div>

            {/* Contact Button */}

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3
              px-7 py-4 rounded-full font-semibold
              bg-gradient-to-r from-cyan-400
              to-blue-400 text-slate-950
              shadow-lg shadow-cyan-500/20
              hover:shadow-cyan-500/40
              transition-shadow"
            >

              Let's Work Together

              <ArrowRight size={20} />

            </motion.a>

          </motion.div>

          {/* Right Side Education Timeline */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="flex items-center gap-3 mb-9">

              <GraduationCap
                size={34}
                className="text-cyan-600
                dark:text-cyan-400"
              />

              <h3 className="text-2xl md:text-3xl
              font-bold text-slate-900 dark:text-white">

                My Education

              </h3>

            </div>

            {/* Timeline Container */}

            <div className="relative">

              {/* Vertical Timeline Line */}

              <div className="absolute left-5
              top-0 bottom-0 w-0.5
              bg-gradient-to-b from-cyan-500
              via-blue-500 to-purple-500">
              </div>

              {/* Education Cards */}

              <div className="space-y-8">

                {education.map((item, index) => {

                  const Icon = item.icon;

                  return (

                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.15,
                      }}
                      className="relative pl-14 sm:pl-16"
                    >

                      {/* Timeline Icon */}

                      <div className="absolute
                      left-0 top-5 w-10 h-10
                      rounded-full flex items-center
                      justify-center
                      bg-gradient-to-br
                      from-cyan-500 to-blue-600
                      shadow-lg shadow-cyan-500/30">

                        <Icon
                          size={20}
                          className="text-white"
                        />

                      </div>

                      {/* Education Card */}

                      <motion.div
                        whileHover={{
                          y: -6,
                          scale: 1.01,
                        }}
                        className="p-5 md:p-6
                        rounded-2xl
                        bg-slate-50/90 dark:bg-white/5
                        backdrop-blur-xl
                        border border-gray-200
                        dark:border-white/10
                        hover:border-cyan-500
                        dark:hover:border-cyan-400
                        shadow-md hover:shadow-xl
                        hover:shadow-cyan-500/10
                        transition-colors duration-300"
                      >

                        {/* Duration Badge */}

                        <span className="inline-block
                        px-3 py-1 mb-4 rounded-full
                        text-xs font-medium
                        bg-cyan-500/10
                        text-cyan-700 dark:text-cyan-400">

                          {item.duration}

                        </span>

                        {/* Course Name */}

                        <h4 className="text-lg
                        md:text-xl font-bold
                        text-slate-900 dark:text-white
                        mb-2">

                          {item.title}

                        </h4>

                        {/* Institution */}

                        <p className="font-medium
                        text-cyan-700 dark:text-cyan-400
                        text-sm mb-2">

                          {item.institution}

                        </p>

                        {/* Location */}

                        {item.location && (

                          <div className="flex items-center
                          gap-2 mb-3 text-sm
                          text-slate-600 dark:text-gray-400">

                            <MapPin size={15} />

                            {item.location}

                          </div>

                        )}

                        {/* Description */}

                        <p className="text-sm
                        text-slate-600 dark:text-gray-400
                        leading-7">

                          {item.description}

                        </p>

                      </motion.div>

                    </motion.div>

                  );

                })}

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>

  );
};

export default About;