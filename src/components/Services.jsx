import weatherImg from "../assets/weather.png";
import diseaseImg from "../assets/disease.jpg";
import soilImg from "../assets/soil.jpg";
import fertigationImg from "../assets/fertilization.png";
import { motion } from "framer-motion";
const services = [
  {
    title: "Real-Time Weather Alerts",
    description:
      "Instant alerts for temperature, rainfall, frost, humidity, and wind to safeguard orchards from sudden climate changes.",
    image: weatherImg,
  },
  {
    title: "Disease Prediction System",
    description:
      "AI-powered disease risk analysis using weather and environmental data to prevent crop loss before it spreads.",
    image: diseaseImg,
  },
  {
    title: "Soil Health Monitoring",
    description:
      "Track soil moisture, nutrients, and conditions to optimize irrigation and ensure long-term soil sustainability.",
    image: soilImg,
  },
  {
    title: "Pesticide & Fertigation Advisory",
    description:
      "Smart, data-driven recommendations for precise pesticide and fertigation application, reducing cost and impact.",
    image: fertigationImg,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Smart Orchard Services
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Intelligent, data-driven services designed to maximize orchard
            productivity and sustainability.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative h-80 rounded-2xl overflow-hidden group"
            >
              {/* Background Image */}
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 h-full w-full object-cover scale-100 group-hover:scale-110 transition duration-700"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>

              {/* Content */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-300 opacity-90">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;