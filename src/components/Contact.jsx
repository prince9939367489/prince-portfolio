import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  MapPin,
  Send,
  BriefcaseBusiness,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { services } from "../data/services";

const Contact = ({ selectedService, setSelectedService }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: selectedService || "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setFormData((current) => ({
        ...current,
        service: selectedService,
      }));
    }
  }, [selectedService]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (name === "service" && setSelectedService) {
      setSelectedService(value);
    }
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setStatus("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("configuration");
      setIsSending(false);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          service: formData.service,
          phone: formData.phone || "Not provided",
          budget: formData.budget || "Not specified",
          message: formData.message,
        },
        { publicKey }
      );

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        budget: "",
        message: "",
      });

      if (setSelectedService) {
        setSelectedService("");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;

  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden
      bg-slate-50 dark:bg-slate-950
      transition-colors duration-500"
    >
      <div className="absolute top-20 -left-32
      w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-32
      w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-700 dark:text-cyan-400
          font-semibold uppercase tracking-[4px] mb-3 text-sm">
            Let's Connect
          </p>
          <h2 className="text-4xl md:text-5xl font-bold
          text-slate-900 dark:text-white">
            Contact{" "}
            <span className="bg-gradient-to-r
            from-cyan-500 to-purple-500
            bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="w-24 h-1 mx-auto mt-5
          bg-gradient-to-r from-cyan-500
          to-purple-500 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-10 items-start">
          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            className="p-7 rounded-3xl
            bg-white dark:bg-white/5
            border border-gray-200 dark:border-white/10
            shadow-xl"
          >
            <h3 className="text-2xl font-bold
            text-slate-900 dark:text-white mb-4">
              Start a conversation
            </h3>
            <p className="text-slate-600 dark:text-gray-400
            leading-7 mb-8">
              Have a project, opportunity or idea? Send a message
              and I will get back to you soon.
            </p>

            <div className="space-y-5">
              {contactEmail && (
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-start gap-3
                  text-slate-700 dark:text-gray-300
                  hover:text-cyan-600 dark:hover:text-cyan-400"
                >
                  <Mail size={21} className="text-cyan-500 shrink-0 mt-0.5" />
                  <span className="text-sm [overflow-wrap:anywhere]">
                    {contactEmail}
                  </span>
                </a>
              )}

              <div className="flex items-start gap-3
              text-slate-700 dark:text-gray-300">
                <MapPin size={21} className="text-cyan-500 shrink-0 mt-0.5" />
                <span className="text-sm">India · Available Remotely</span>
              </div>

              <div className="flex items-start gap-3
              text-slate-700 dark:text-gray-300">
                <BriefcaseBusiness size={21}
                  className="text-cyan-500 shrink-0 mt-0.5" />
                <span className="text-sm">Open to Freelance and Internship Work</span>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={submitForm}
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            className="p-7 md:p-8 rounded-3xl
            bg-white dark:bg-white/5
            border border-gray-200 dark:border-white/10
            shadow-xl"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">
                <span className="block text-sm font-medium mb-2
                text-slate-700 dark:text-gray-300">
                  Name
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl
                  bg-slate-50 dark:bg-slate-900
                  border border-gray-200 dark:border-white/10
                  focus:border-cyan-500 focus:outline-none"
                  placeholder="Your name"
                />
              </label>

              <label className="block">
                <span className="block text-sm font-medium mb-2
                text-slate-700 dark:text-gray-300">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl
                  bg-slate-50 dark:bg-slate-900
                  border border-gray-200 dark:border-white/10
                  focus:border-cyan-500 focus:outline-none"
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="block mt-5">
              <span className="block text-sm font-medium mb-2
              text-slate-700 dark:text-gray-300">
                Service
              </span>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl
                bg-slate-50 dark:bg-slate-900
                border border-gray-200 dark:border-white/10
                focus:border-cyan-500 focus:outline-none"
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Custom Project">Custom Project</option>
              </select>
            </label>

            <div className="grid sm:grid-cols-2 gap-5 mt-5">

              {/* Phone Number */}

              <label className="block">

                <span className="block text-sm font-medium mb-2
                text-slate-700 dark:text-gray-300">

                  Phone Number (Optional)

                </span>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  maxLength={20}
                  className="w-full px-4 py-3 rounded-xl
                  bg-slate-50 dark:bg-slate-900
                  border border-gray-200 dark:border-white/10
                  focus:border-cyan-500 focus:outline-none"
                />

              </label>

              {/* Project Budget */}

              <label className="block">

                <span className="block text-sm font-medium mb-2
                text-slate-700 dark:text-gray-300">

                  Project Budget

                </span>

                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl
                  bg-slate-50 dark:bg-slate-900
                  border border-gray-200 dark:border-white/10
                  focus:border-cyan-500 focus:outline-none"
                >

                  <option value="">Select Budget</option>
                  <option value="Below ₹2000">Below ₹2,000</option>
                  <option value="₹2000 - ₹5000">₹2,000 - ₹5,000</option>
                  <option value="₹5000 - ₹10000">₹5,000 - ₹10,000</option>
                  <option value="₹10000 - ₹25000">₹10,000 - ₹25,000</option>
                  <option value="₹25000 - ₹50000">₹25,000 - ₹50,000</option>
                  <option value="Above ₹50000">Above ₹50,000</option>
                  <option value="Let's Discuss">Let's Discuss</option>

                </select>

              </label>

            </div>

            <label className="block mt-5">
              <span className="block text-sm font-medium mb-2
              text-slate-700 dark:text-gray-300">
                Message
              </span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-xl resize-y
                bg-slate-50 dark:bg-slate-900
                border border-gray-200 dark:border-white/10
                focus:border-cyan-500 focus:outline-none"
                placeholder="Tell me about your project..."
              />
            </label>

            <motion.button
              type="submit"
              disabled={isSending}
              whileHover={{ scale: isSending ? 1 : 1.02 }}
              whileTap={{ scale: isSending ? 1 : 0.98 }}
              className="mt-6 w-full sm:w-auto inline-flex
              items-center justify-center gap-3 px-7 py-4
              rounded-full font-semibold
              bg-gradient-to-r from-cyan-400 to-blue-400
              text-slate-950 disabled:opacity-60"
            >
              {isSending ? "Sending..." : "Send Message"}
              <Send size={20} />
            </motion.button>

            {status === "success" && (
              <div className="mt-5 flex items-center gap-2
              text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={20} />
                <span className="text-sm">Your message was sent successfully.</span>
              </div>
            )}

            {status === "error" && (
              <div className="mt-5 flex items-center gap-2
              text-red-600 dark:text-red-400">
                <AlertCircle size={20} />
                <span className="text-sm">Unable to send your message. Please try again.</span>
              </div>
            )}

            {status === "configuration" && (
              <div className="mt-5 flex items-center gap-2
              text-amber-600 dark:text-amber-400">
                <AlertCircle size={20} />
                <span className="text-sm">Email configuration is missing.</span>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
