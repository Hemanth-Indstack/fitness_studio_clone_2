import { motion } from "framer-motion";
import { fadeUp, fadeDown, fadeLeft } from "../animations/variants";

export default function CtaBanner() {
  return (
    <section
      id="gallery"
      className="relative py-36 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/28636774/pexels-photo-28636774.png"
          alt="Class environment"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay like Nicepage shading */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-6 text-center text-white">
        
        <motion.h2
          variants={fadeDown}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold"
        >
          Explore Our Classes
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-6 max-w-2xl mx-auto text-lg leading-relaxed text-white/90"
        >
          Discover a range of guided sessions designed to build strength,
          improve mobility, and support long-term wellbeing through
          consistent practice.
        </motion.p>

        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10"
        >
          <button className="inline-block border-2 border-white px-8 py-3 text-sm tracking-wide hover:bg-cyan-400 hover:border-cyan-400 transition">
            Become a Member
          </button>
        </motion.div>
      </div>
    </section>
  );
}
