import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-24 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get in Touch with Smart Orchard
            </h2>

            <p className="text-gray-300 mb-6 max-w-md">
              Have questions about real-time weather alerts, disease prediction,
              or smart advisories? Our team is here to help you grow smarter.
            </p>

            <ul className="space-y-3 text-gray-300 text-sm">
              <li>🌦️ Real-time weather intelligence</li>
              <li>🦠 Early disease risk alerts</li>
              <li>🌱 Soil & fertigation insights</li>
              <li>📊 Data-driven orchard decisions</li>
            </ul>
             <div className="mt-8">
                <a
              href={"https://www.applekul.com/kulnet"} target="blank"
              className=" px-5 py-3 rounded-full text-white border border-amber-600 hover:bg-white hover:text-black transition "
            >
             Join The Kulnet
            </a></div>
          </div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              Contact Us
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
              >
                Send Message
              </button>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
