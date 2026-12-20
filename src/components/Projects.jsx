import { useState, useRef } from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import { FaGithub } from "react-icons/fa";

import {
  ExternalLink,
  ArrowUpRight,
  X,
  CheckCircle2,
  FolderOpen,
} from "lucide-react";

import {
  projects,
  projectCategories,
} from "../data/projects";

const Projects = () => {

  const [activeCategory, setActiveCategory] =
    useState("All");

  const [selectedProject, setSelectedProject] =
    useState(null);

  const [failedImages, setFailedImages] =
    useState({});

  const dialogRef = useRef(null);

  // Filter Projects

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeCategory)
        );

  // Open Details Popup

  const openProject = (project) => {

    setSelectedProject(project);

    dialogRef.current?.showModal();

  };

  // Close Details Popup

  const closeProject = () => {

    dialogRef.current?.close();

  };

  return (

    <section
      id="projects"
      className="relative py-24 overflow-hidden
      bg-white dark:bg-slate-900
      transition-colors duration-500"
    >

      {/* Background Effects */}

      <div className="absolute top-0 -left-32
      w-96 h-96 bg-purple-500/10
      rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 -right-32
      w-96 h-96 bg-cyan-500/10
      rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}

      <div className="relative z-10 max-w-7xl
      mx-auto px-6 lg:px-10">

        {/* Heading */}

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

            Explore My Work

          </p>

          <h2 className="text-4xl md:text-5xl
          font-bold text-slate-900 dark:text-white">

            Featured{" "}

            <span className="bg-gradient-to-r
            from-cyan-500 via-blue-500
            to-purple-500 bg-clip-text
            text-transparent">

              Projects

            </span>

          </h2>

          <div className="w-24 h-1 mt-5 mx-auto
          bg-gradient-to-r from-cyan-500
          to-purple-500 rounded-full">
          </div>

          <p className="mt-6 max-w-2xl mx-auto
          text-slate-600 dark:text-gray-400
          leading-7">

            A selection of my work in full-stack
            development, artificial intelligence,
            machine learning and data analysis.

          </p>

        </motion.div>

        {/* Category Buttons */}

        <div className="flex flex-wrap
        items-center justify-center gap-3 mb-14">

          {projectCategories.map((category) => (

            <button
              key={category}

              type="button"

              onClick={() =>
                setActiveCategory(category)
              }

              aria-pressed={
                activeCategory === category
              }

              className={`px-5 py-2.5 rounded-full
              text-sm font-medium border
              transition-all duration-300

              ${
                activeCategory === category

                  ? `bg-gradient-to-r
                     from-cyan-400 to-blue-400
                     text-slate-950 border-transparent
                     shadow-lg shadow-cyan-500/20`

                  : `bg-slate-50 dark:bg-white/5
                     border-gray-200 dark:border-white/10
                     text-slate-700 dark:text-gray-300
                     hover:border-cyan-500
                     dark:hover:border-cyan-400`
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* Projects Grid */}

        <motion.div
          layout
          className="grid grid-cols-1
          md:grid-cols-2 gap-8"
        >

          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project) => {

              const Icon = project.icon;

              return (

                <motion.article
                  layout
                  key={project.id}

                  initial={{
                    opacity: 0,
                    y: 40,
                  }}

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  exit={{
                    opacity: 0,
                    scale: 0.9,
                  }}

                  whileHover={{
                    y: -8,
                  }}

                  transition={{
                    duration: 0.4,
                  }}

                  className="group flex flex-col
                  overflow-hidden rounded-3xl
                  bg-slate-50 dark:bg-white/5
                  backdrop-blur-xl border
                  border-gray-200 dark:border-white/10
                  hover:border-cyan-500
                  dark:hover:border-cyan-400
                  shadow-md hover:shadow-xl
                  hover:shadow-cyan-500/10
                  transition-colors duration-300"
                >

                  {/* Project Image */}

                  <div
                    className={`relative overflow-hidden
                    aspect-video bg-gradient-to-br
                    ${project.gradient}`}
                  >

                    {!failedImages[project.id] ? (

                      <img
                        src={project.image}

                        alt={project.title}

                        loading="lazy"

                        onError={() =>
                          setFailedImages((previous) => ({
                            ...previous,
                            [project.id]: true,
                          }))
                        }

                        className="w-full h-full
                        object-cover
                        group-hover:scale-110
                        transition-transform
                        duration-700"
                      />

                    ) : (

                      <div className="w-full h-full
                      flex flex-col justify-center
                      items-center text-white gap-5">

                        <Icon
                          className="text-7xl
                          group-hover:scale-110
                          transition-transform
                          duration-500"
                        />

                        <h3 className="text-xl
                        md:text-2xl font-bold
                        text-center px-4">

                          {project.subtitle}

                        </h3>

                      </div>

                    )}

                    {/* Project Number */}

                    <span className="absolute top-4
                    left-4 px-3 py-1.5 rounded-full
                    bg-black/60 backdrop-blur-md
                    text-white text-xs font-medium">

                      Project 0{project.id}

                    </span>

                    {/* Open Project Button */}

                    <button
                      type="button"

                      onClick={() =>
                        openProject(project)
                      }

                      aria-label={
                        `View ${project.title} details`
                      }

                      className="absolute top-4 right-4
                      p-3 rounded-full bg-black/60
                      text-white backdrop-blur-md
                      hover:bg-cyan-500
                      hover:text-black
                      transition duration-300"
                    >

                      <ArrowUpRight size={20} />

                    </button>

                  </div>

                  {/* Project Information */}

                  <div className="p-6 md:p-8
                  flex flex-col flex-1">

                    <p className="text-sm
                    text-cyan-700 dark:text-cyan-400
                    font-medium mb-2">

                      {project.subtitle}

                    </p>

                    <h3 className="text-xl
                    md:text-2xl font-bold
                    text-slate-900 dark:text-white
                    mb-4">

                      {project.title}

                    </h3>

                    <p className="text-slate-600
                    dark:text-gray-400
                    leading-7 text-sm md:text-base
                    mb-6">

                      {project.description}

                    </p>

                    {/* Technology Badges */}

                    <div className="flex flex-wrap
                    gap-2 mb-7">

                      {project.technologies.map(
                        (technology) => (

                          <span
                            key={technology}

                            className="px-3 py-1.5
                            rounded-full text-xs
                            font-medium bg-cyan-500/10
                            text-cyan-700
                            dark:text-cyan-400
                            border border-cyan-500/20"
                          >

                            {technology}

                          </span>

                        )
                      )}

                    </div>

                    {/* Action Buttons */}

                    <div className="mt-auto flex
                    flex-wrap gap-3 items-center">

                      {/* GitHub */}

                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"

                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}

                        className="inline-flex
                        items-center gap-2
                        px-5 py-3 rounded-xl
                        text-sm font-medium
                        bg-slate-900 dark:bg-white/10
                        text-white
                        hover:bg-slate-700
                        dark:hover:bg-white/20
                        transition-colors"
                      >

                        <FaGithub size={19} />

                        Source Code

                      </motion.a>

                      {/* Live Demo */}

                      {project.demo && (

                        <motion.a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"

                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}

                          className="inline-flex
                          items-center gap-2
                          px-5 py-3 rounded-xl
                          text-sm font-semibold
                          bg-gradient-to-r
                          from-cyan-400 to-blue-400
                          text-slate-950"
                        >

                          <ExternalLink size={18} />

                          Live Demo

                        </motion.a>

                      )}

                      {/* View Details */}

                      <button
                        type="button"

                        onClick={() =>
                          openProject(project)
                        }

                        className="inline-flex
                        items-center gap-2
                        text-sm font-medium
                        text-cyan-700 dark:text-cyan-400
                        hover:underline py-3"
                      >

                        View Details

                        <ArrowUpRight size={17} />

                      </button>

                    </div>

                  </div>

                </motion.article>

              );

            })}

          </AnimatePresence>

        </motion.div>

        {/* All GitHub Projects Button */}

        <div className="flex justify-center mt-14">

          <motion.a
            href="https://github.com/prince9939367489?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"

            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}

            className="inline-flex items-center
            gap-3 px-7 py-4 rounded-full
            border border-cyan-500
            text-cyan-700 dark:text-cyan-400
            hover:bg-cyan-500/10
            font-semibold transition-colors"
          >

            <FaGithub size={23} />

            View All Projects

            <ArrowUpRight size={20} />

          </motion.a>

        </div>

      </div>

      {/* Project Details Popup */}

      <dialog
        ref={dialogRef}

        aria-labelledby="project-modal-title"

        onClose={() => setSelectedProject(null)}

        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeProject();
          }
        }}

        className="m-auto w-[92%] max-w-xl
        max-h-[85vh] overflow-y-auto
        rounded-3xl bg-white dark:bg-slate-900
        text-slate-900 dark:text-white
        border border-gray-200 dark:border-white/10
        shadow-2xl
        backdrop:bg-black/70
        backdrop:backdrop-blur-sm"
      >

        {selectedProject && (

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}

            className="p-6 md:p-8"
          >

            {/* Popup Header */}

            <div className="flex justify-between
            items-start gap-4 mb-6">

              <div>

                <FolderOpen
                  size={32}
                  className="text-cyan-500 mb-4"
                />

                <h3
                  id="project-modal-title"
                  className="text-2xl font-bold"
                >

                  {selectedProject.title}

                </h3>

              </div>

              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"

                className="p-2 rounded-full
                bg-gray-100 dark:bg-white/10
                hover:bg-red-500
                hover:text-white transition-colors"
              >

                <X size={23} />

              </button>

            </div>

            {/* Project Details */}

            <p className="text-slate-600
            dark:text-gray-400 leading-7 mb-7">

              {selectedProject.details}

            </p>

            {/* Key Features */}

            <h4 className="text-lg font-bold mb-4">

              Key Features

            </h4>

            <div className="space-y-3 mb-7">

              {selectedProject.features.map(
                (feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={19}
                      className="text-emerald-500 shrink-0"
                    />

                    <span className="text-sm
                    text-slate-700 dark:text-gray-300">

                      {feature}

                    </span>

                  </div>

                )
              )}

            </div>

            {/* Technologies */}

            <h4 className="text-lg font-bold mb-4">

              Technologies Used

            </h4>

            <div className="flex flex-wrap gap-2">

              {selectedProject.technologies.map(
                (tech) => (

                  <span
                    key={tech}
                    className="px-3 py-1.5
                    bg-cyan-500/10 border
                    border-cyan-500/20
                    text-cyan-700 dark:text-cyan-400
                    rounded-full text-xs font-medium"
                  >

                    {tech}

                  </span>

                )
              )}

            </div>

          </motion.div>

        )}

      </dialog>

    </section>

  );

};

export default Projects;