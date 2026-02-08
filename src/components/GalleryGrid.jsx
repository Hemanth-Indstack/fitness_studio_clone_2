import { motion } from "framer-motion";
import { fadeUp, flipInX } from "../animations/variants";

const items = [
  {
    title: "Hatha Yoga",
    img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b",
  },
  {
    title: "Strength + HIIT",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
  },
  {
    title: "Specialty Classes",
    img: "https://images.pexels.com/photos/8034584/pexels-photo-8034584.jpeg",
  },
  {
    title: "Pilates",
    img: "https://images.pexels.com/photos/31509830/pexels-photo-31509830.jpeg",
  },
  {
    title: "Hot Yoga",
    img: "https://images.unsplash.com/photo-1556817411-31ae72fa3ea0",
  },
  {
    title: "Cardio",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
  },
  {
    title: "Free Weights",
    img: "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285",
  },
  {
    title: "Indoor Cycling",
    img: "https://images.unsplash.com/photo-1549576490-b0b4831ef60a",
  },
];

export default function GalleryGrid() {
  return (
    <section id="classes" className="py-32 bg-cyan-400">

      <div className="max-w-7xl mx-auto px-6 text-white">

        {/* Section header */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-center"
        >
          Classes
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-4 text-center text-white/90"
        >
          What we have to offer our members
        </motion.p>

        {/* Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={flipInX}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white text-neutral-900 rounded-2xl p-4 flex flex-col items-center"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-56 object-cover rounded-xl"
              />

              <h4 className="mt-4 text-lg font-medium text-center">
                {item.title}
              </h4>

              <button className="mt-3 text-sm tracking-wide text-cyan-500 hover:underline">
                more
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
