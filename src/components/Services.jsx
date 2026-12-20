import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import { services } from "../data/services";

const Services = ({ setSelectedService }) => {

  // Handle service selection

  const handleServiceClick = (serviceName) => {

    setSelectedService(serviceName);

    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
      });

  };

  return (

    <section
      id="services"
      className="relative py-24 overflow-hidden
      bg-slate-50 dark:bg-slate-950
      transition-colors duration-500"
    >

      {/* Background Glow */}

      <div
        className="absolute top-0 -left-32
        w-96 h-96 bg-cyan-500/10
        rounded-full blur-3xl pointer-events-none"
      />

      <div
        className="absolute bottom-0 -right-32
        w-96 h-96 bg-purple-500/10
        rounded-full blur-3xl pointer-events-none"
      />

      {/* Main Container */}

      <div className="relative z-10
      max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}

          className="text-center mb-16"
        >

          <p className="text-cyan-700
          dark:text-cyan-400 text-sm
          uppercase tracking-[4px]
          font-semibold mb-3">

            What I Offer

          </p>

          <h2 className="text-4xl md:text-5xl
          font-bold text-slate-900 dark:text-white">

            My{" "}

            <span className="bg-gradient-to-r
            from-cyan-500 via-blue-500
            to-purple-500 bg-clip-text
            text-transparent">

              Services

            </span>

          </h2>

          <div className="w-24 h-1 mt-5 mx-auto
          bg-gradient-to-r from-cyan-500
          to-purple-500 rounded-full">
          </div>

          <p className="mt-6 max-w-2xl mx-auto
          text-slate-600 dark:text-gray-400
          leading-7">

            From responsive websites to data analysis
            and machine learning applications, I offer
            development services tailored to your
            project requirements.

          </p>

        </motion.div>

        {/* Services Grid */}

        <div className="grid grid-cols-1
        sm:grid-cols-2 lg:grid-cols-3
        xl:grid-cols-4 gap-6">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <motion.article

                key={service.id}

                initial={{
                  opacity: 0,
                  y: 50,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={{
                  once: true,
                  amount: 0.15,
                }}

                transition={{
                  duration: 0.5,
                  delay: (index % 4) * 0.1,
                }}

                whileHover={{
                  y: -10,
                  borderColor: service.color,
                  boxShadow:
                    `0 15px 40px ${service.color}25`,
                }}

                className="relative group
                flex flex-col overflow-hidden
                p-6 rounded-3xl
                bg-white/90 dark:bg-white/5
                backdrop-blur-xl border
                border-gray-200 dark:border-white/10
                shadow-sm"
              >

                {/* Top Animated Border */}

                <div
                  className="absolute top-0 left-0
                  w-0 h-1 group-hover:w-full
                  transition-all duration-500"

                  style={{
                    background: `linear-gradient(
                      to right,
                      ${service.color},
                      #8B5CF6
                    )`,
                  }}
                />

                {/* Service Icon */}

                <div className="flex items-center
                justify-between mb-6">

                  <motion.div

                    whileHover={{
                      rotate: 10,
                      scale: 1.1,
                    }}

                    className="w-14 h-14 rounded-2xl
                    flex items-center justify-center"

                    style={{
                      backgroundColor:
                        `${service.color}18`,
                    }}
                  >

                    <Icon
                      size={30}

                      style={{
                        color: service.color,
                      }}
                    />

                  </motion.div>

                  <span className="text-3xl font-bold
                  text-slate-200 dark:text-white/10">

                    {String(service.id).padStart(2, "0")}

                  </span>

                </div>

                {/* Service Title */}

                <h3 className="text-xl font-bold
                text-slate-900 dark:text-white
                mb-4">

                  {service.title}

                </h3>

                {/* Description */}

                <p className="text-sm
                text-slate-600 dark:text-gray-400
                leading-7 mb-6">

                  {service.description}

                </p>

                {/* Pricing */}

                <div className="mb-6">

                  <p className="text-xs
                  font-medium uppercase
                  tracking-wider text-slate-500
                  dark:text-gray-400 mb-2">

                    Starting From

                  </p>

                  <div className="flex items-end gap-2">

                    <span className="text-3xl font-bold
                    text-slate-900 dark:text-white">

                      ₹{service.price.toLocaleString("en-IN")}

                    </span>

                    <span className="text-sm
                    text-slate-500 dark:text-gray-400
                    mb-1">

                      / project

                    </span>

                  </div>

                </div>

                {/* Divider */}

                <div className="w-full h-px
                bg-gray-200 dark:bg-white/10 mb-6">
                </div>

                {/* Features */}

                <ul className="space-y-3 mb-8">

                  {service.features.map((feature) => (

                    <li
                      key={feature}
                      className="flex items-start gap-3"
                    >

                      <CheckCircle2
                        size={17}
                        className="text-emerald-500
                        shrink-0 mt-0.5"
                      />

                      <span className="text-sm
                      text-slate-600 dark:text-gray-300">

                        {feature}

                      </span>

                    </li>

                  ))}

                </ul>

                {/* Get Quote Button */}

                <motion.button

                  type="button"

                  onClick={() =>
                    handleServiceClick(service.title)
                  }

                  whileHover={{
                    scale: 1.03,
                  }}

                  whileTap={{
                    scale: 0.96,
                  }}

                  className="mt-auto w-full
                  flex items-center justify-center
                  gap-2 px-5 py-3.5
                  rounded-xl font-semibold
                  text-sm border border-cyan-500/40
                  bg-cyan-500/10
                  text-cyan-700 dark:text-cyan-400
                  hover:bg-cyan-400
                  hover:text-slate-950
                  dark:hover:text-slate-950
                  transition-colors duration-300"
                >

                  Get a Quote

                  <ArrowUpRight size={18} />

                </motion.button>

              </motion.article>

            );

          })}

        </div>

        {/* Pricing Information */}

        <p className="text-center mt-8
        text-sm text-slate-500 dark:text-gray-400">

          Prices are starting estimates. Final pricing
          depends on project scope, features and
          delivery timeline. Hosting and third-party
          service charges are separate.

        </p>

        {/* Custom Project Banner */}

        <motion.div

          initial={{
            opacity: 0,
            y: 40,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{
            once: true,
          }}

          transition={{
            duration: 0.6,
          }}

          className="relative overflow-hidden
          mt-16 p-8 md:p-12 rounded-3xl
          border border-cyan-500/20
          bg-gradient-to-r from-cyan-500/10
          via-blue-500/10 to-purple-500/10
          backdrop-blur-xl"
        >

          <div className="flex flex-col lg:flex-row
          items-center justify-between
          gap-8 text-center lg:text-left">

            {/* Left Content */}

            <div>

              <div className="flex items-center
              justify-center lg:justify-start
              gap-3 mb-4">

                <MessageCircle
                  size={30}
                  className="text-cyan-600
                  dark:text-cyan-400"
                />

                <h3 className="text-2xl md:text-3xl
                font-bold text-slate-900 dark:text-white">

                  Have a Project in Mind?

                </h3>

              </div>

              <p className="text-slate-600
              dark:text-gray-400 max-w-xl leading-7">

                Tell me about your business, your goals
                and the features you need. Let's discuss
                a solution that fits your budget.

              </p>

            </div>

            {/* Contact Button */}

            <motion.button

              type="button"

              onClick={() =>
                handleServiceClick("Custom Project")
              }

              whileHover={{
                scale: 1.05,
              }}

              whileTap={{
                scale: 0.95,
              }}

              className="inline-flex items-center
              justify-center gap-3 px-8 py-4
              rounded-full font-semibold
              bg-gradient-to-r from-cyan-400
              to-blue-400 text-slate-950
              shadow-lg shadow-cyan-500/20
              whitespace-nowrap"
            >

              Let's Talk

              <ArrowRight size={20} />

            </motion.button>

          </div>

        </motion.div>

      </div>

    </section>

  );

};

export default Services;