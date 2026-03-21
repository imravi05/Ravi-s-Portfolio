"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-4">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-6xl font-bold"
      >
        Ravi Shinde
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-gray-400 text-lg md:text-xl max-w-xl"
      >
        Building scalable apps & intelligent systems. Passionate about Flutter, Backend & AI.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex gap-4"
      >
        <button
          onClick={() =>
            window.scrollTo({
              top: window.innerHeight,
              behavior: "smooth",
            })
          }
          className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:scale-105 transition"
        >
          View Projects
        </button>

        <button className="border px-6 py-3 rounded-xl hover:bg-white hover:text-black transition">
          Contact Me
        </button>
      </motion.div>

    </section>
  );
}