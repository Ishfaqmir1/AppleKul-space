import React from "react";
import { motion } from "framer-motion";
import about from "../assets/about.png";

function About() {
  return (
    <section
      id="about"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
     
      <motion.img
        src={about}
        alt="AgriTech About"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 20,
          ease: "easeOut",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/40" />
      <div className="absolute inset-0 bg-black/0 backdrop-blur-[1px]" />

     
      <motion.div
        className="relative z-10 max-w-5xl px-6 text-center"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
          About Us
        </h2>

        <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-3xl mx-auto">
          Making{" "}
          <span className="text-green-400 font-semibold">
            AgriTech sustainable
          </span>{" "}
          means empowering farmers to optimize agronomic practices through
          intelligent, accessible technologies—driving long-term{" "}
          <span className="text-green-400 font-semibold">
            environmental and economic growth
          </span>
          .
        </p>
      </motion.div>
    </section>
  );
}

export default About;
