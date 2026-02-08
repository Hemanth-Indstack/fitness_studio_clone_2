import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, fadeRight } from "../animations/variants";

const images = [
  "https://images.pexels.com/photos/4162477/pexels-photo-4162477.jpeg",
  "https://images.pexels.com/photos/31012863/pexels-photo-31012863.jpeg",
  "https://images.pexels.com/photos/30147880/pexels-photo-30147880.jpeg",
];

export default function ContactSection() {
  const [index, setIndex] = useState(0);

  // auto change every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="contact"
      className="relative min-h-screen grid md:grid-cols-2"
    >
      {/* LEFT — DYNAMIC IMAGE SIDE */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={images[index]}
            alt="Studio environment"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </AnimatePresence>

        {/* subtle overlay to keep theme */}
        <div className="absolute inset-0 bg-cyan-400/20" />
      </div>

      {/* RIGHT — CONTACT FORM */}
      <div className="bg-cyan-400 flex items-center">
        <div className="w-full max-w-md px-8 py-24 text-white">
          
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-semibold"
          >
            Let’s talk
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-4 text-white/90 leading-relaxed"
          >
            Share a few details and we’ll get back to you with
            clarity and intention.
          </motion.p>

          <motion.form
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 grid gap-6"
          >
            <input
              type="text"
              placeholder="Your name"
              className="w-full p-4 rounded-md text-neutral-900 outline-none"
            />

            <input
              type="email"
              placeholder="Email address"
              className="w-full p-4 rounded-md text-neutral-900 outline-none"
            />

            <textarea
              rows="4"
              placeholder="Tell us about your project"
              className="w-full p-4 rounded-md text-neutral-900 outline-none resize-none"
            />

            <button
              type="submit"
              className="self-start bg-white text-cyan-500 px-8 py-3 rounded-md text-sm tracking-wide hover:bg-cyan-100 transition"
            >
              Send message →
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
