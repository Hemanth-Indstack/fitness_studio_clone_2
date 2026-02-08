import { motion } from "framer-motion";
import {
  fadeUp,
  fadeLeft,
  fadeRight,
  flipInX,
} from "../animations/variants";

export default function HeroGallery() {
  return (
    <section
      id="hero"
      className="pt-40 pb-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative">

        {/* BACKGROUND RING — slow editorial presence */}
        <motion.div
          variants={flipInX}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          animate={{
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 12,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[360px] h-[360px] rounded-full border-8 border-cyan-200"
        />

        {/* BACKGROUND FILLED CIRCLE — gentle vertical drift */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 10,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="absolute top-16 left-[52%] w-40 h-40 rounded-full bg-cyan-400"
        />

        {/* MAIN IMAGE — focus anchor */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative mx-auto w-[260px] h-[260px] rounded-full overflow-hidden z-10"
        >
          <img
            src="https://images.pexels.com/photos/3757944/pexels-photo-3757944.jpeg"
            alt="Gallery highlight"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* SECONDARY DOT — slow lateral movement */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          animate={{ x: [-6, 6, -6] }}
          transition={{
            duration: 8,
            ease: "easeInOut",
            repeat: Infinity,
          }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-cyan-300"
        />

        {/* TEXT BLOCK — delayed, confident */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative mt-32 mx-auto max-w-xl bg-white px-10 py-8 rounded-md text-center"
        >
          <h2 className="text-2xl md:text-3xl font-semibold">
            Training Programs + Modalities
          </h2>

          <p className="mt-4 text-neutral-600 leading-relaxed">
            A visual overview of our training formats, movement systems,
            and class experiences — designed to support strength,
            flexibility, and balance.
          </p>

          <motion.button
            whileHover={{ y: -2 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mt-6 inline-block px-6 py-2 rounded-md bg-cyan-400 text-white text-sm tracking-wide"
          >
            Learn more
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
