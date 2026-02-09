import { motion } from "framer-motion";
import TypingText from "./TypingText";

const Home = () => {
  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden"
    >
 
      <motion.div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage:
            "url('https://cdn.prod.website-files.com/67eddaaf88c635afeb05f614/67eee00862dad7a3832037ea_test123visual.png')",
        }}
        initial={{ scale: 1.15, y: 0 }}
        animate={{ scale: 1, y: -20 }}
        transition={{
          duration: 20,
          ease: "easeOut",
        }}
      />

  
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/35 " />
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[0.5px]" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-6xl font-bold text-white leading-tight"
          >
            <TypingText text="Welcome to AppleKul™ Space" />
            <br />
            <span className="text-indigo-400">
              <TypingText text="No More Guess Work. Only Daily Insights." />
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl"
          >
            AI-powered IoT network delivering real-time advisories to minimize
            grower risks and increase crop quality & productivity.
            <br />
            <span className="block mt-3 text-gray-400 text-base">
              Weather Alerts · Disease Prediction · Soil Health · Smart
              Fertigation
            </span>
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
            className="mt-10 flex gap-4 flex-wrap"
          >
            <a
              href="#services"
              className="px-7 py-3 rounded-full bg-[#db0535] text-white hover:scale-105 hover:shadow-lg transition-all"
            >
              Get a Live Demo
            </a>

            <a
              href="https://www.applekul.com/contact"
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 rounded-full border border-white/80 text-white hover:bg-white hover:text-black transition-all"
            >
              Contact Us
            </a>
          </motion.div>

          {/* Trademark */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6 }}
            className="mt-10 text-xs tracking-widest text-gray-400"
          >
            © AppleKul Technologies
          </motion.p>

        </div>
      </div>
    </section>
  );
};

export default Home;
