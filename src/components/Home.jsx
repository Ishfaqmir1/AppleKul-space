import { motion } from "framer-motion";
import TypingText from "./TypingText";

const Home = () => {
  return (
    <section
      id="home"
      className="relative h-screen w-full bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.prod.website-files.com/67eddaaf88c635afeb05f614/67eee00862dad7a3832037ea_test123visual.png')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Animated Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white leading-tight"
          >
            <TypingText text="Welcome to AppleKul™ Space  " />
            <br />
            <span className="text-indigo-400">
              <TypingText text="No More Guess Work Only Daily Insights   " />
            </span>
          </motion.h1>

          {/* Animated Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl"
          >
          AI-powered IoT network for advisories to minimise grower risks and increase crop quality & productivity.

Realtime Weather Alerts
Disease Predictions
Soil Health
Pesticide & Fertigation Advisories
          </motion.p>

          {/* Trademark Line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            // className="mt-3 text-sm uppercase tracking-widest text-gray-400"
          >
            © AppleKul Technologies
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2 }}
            className="mt-8 flex gap-4"
          >
            <a
              href="#services"
              className="px-6 py-3 rounded-full bg-[#db0535] text-white hover:bg-indigo-700 transition"
            >
              Get a Live Demo
            </a>

            <a
              href={"https://www.applekul.com/contact"} target="blank"
              className="px-6 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition"
            >
              Contact Us
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Home;
