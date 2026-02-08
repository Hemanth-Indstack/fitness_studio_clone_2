import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "../animations/variants";

export default function ContactInfo() {
  return (
    <section
      id="contact"
      className="relative py-32 bg-cyan-400 text-white overflow-hidden"
    >
      {/* Quiet grounding slab — reduced dominance */}
      <div className="absolute top-0 left-0 w-full h-24 bg-cyan-300" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-20 items-start">
        
        {/* PRESENCE / LOCATION */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-4 md:col-start-2"
        >
          <p className="text-xs tracking-widest uppercase text-white/80">
            Where we work
          </p>

          <p className="mt-4 leading-relaxed text-lg">
            28 Jackson Blvd<br />
            Suite 1020<br />
            Chicago, IL 60604
          </p>
        </motion.div>

        {/* CONNECTION / SOCIAL */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="md:col-span-4 md:col-start-7"
        >
          <p className="text-xs tracking-widest uppercase text-white/80">
            Stay connected
          </p>

          <div className="mt-4 flex flex-col gap-2 text-lg">
            <a href="#" className="hover:opacity-70 transition">
              Facebook
            </a>
            <a href="#" className="hover:opacity-70 transition">
              Twitter
            </a>
            <a href="#" className="hover:opacity-70 transition">
              Instagram
            </a>
          </div>

          <p className="mt-8 text-sm text-white/70">
            © 2022 · Privacy policy
          </p>
        </motion.div>
      </div>
    </section>
  );
}
