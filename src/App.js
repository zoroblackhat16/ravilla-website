import React from "react";
import { motion } from "framer-motion";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const services = [
  { title: "High precision components", desc: "Tight tolerance CNC machining for automotive and aerospace." },
  { title: "High volume critical manufacturing", desc: "Mass production with focus on consistency and reliability." },
  { title: "Development works", desc: "Prototype development and R&D for new product innovations." }
];

const industries = [
  "Automotive Components",
  "Electric Vehicles & Green Mobility",
  "Electrical Connectors & Fittings",
];

function Card({ title, children }) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-2xl shadow-md p-6"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{children}</p>
    </motion.div>
  );
}

function App() {
  return (
    <div
      className="min-h-screen font-sans bg-cover bg-fixed bg-center"
      style={{ backgroundImage: "url('/BG.png')" }}
    >
      <div className="min-h-screen font-sans">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="bg-gradient-to-r from-gray-600 to-gray-450 text-white py-20 text-center"
        >
          <motion.img
            src="/logo.png"
            alt="Ravilla Precision Tech Logo"
            className="mx-auto mb-0.5 w-40 h-40 object-contain"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          />
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl font-bold mb-2 text-black"
          >
            Ravilla Precision Tech
          </motion.h1>
          <p className="text-lg md:text-xl mb-6 text-black">Precision Manufacturing. Trusted Performance.</p>
          <motion.a
            whileHover={{ scale: 1.1 }}
            href="#contact"
            className="inline-block bg-yellow-400 hover:bg-yellow-600 text-white px-6 py-3 rounded-2xl text-black"
          >
            Request a Quote
          </motion.a>
        </motion.header>

        {/* About */}
        <section className="bg-gray-100 py-12 px-6 md:px-12 w-full">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-4 text-black"
          >
            About Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-black "
          >
            Ravilla Precision Tech specializes in precision CNC machining and component manufacturing for
            automotive and industrial applications. Together with Surya Autotech, we deliver high-quality,
            scalable manufacturing with strong quality controls.
          </motion.p>
        </section>

        {/* Services */}
        <section className="bg-gradient-to-r from-gray-600 to-gray-450 py-12 px-6">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((s, i) => (
              <Card key={i} title={s.title}>
                {s.desc}
              </Card>
            ))}
          </div>
        </section>

        {/* Industries */}
        <section className="bg-gradient-to-r from-gray-350 to-gray-250 py-12 px-12 max-w-6xl mx-auto grid place-items-center">
          <h2 className="text-3xl font-bold mb-6 text-center">Industries We Serve</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {industries.map((ind, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-200 rounded-2xl p-6 text-center shadow-sm w-56"
              >
                <h3 className="font-semibold">{ind}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section className="bg-gradient-to-r from-gray-600 to-gray-450 py-12 px-6">
          <h2 className="text-3xl font-bold mb-6 text-center text-black">Our Portfolio</h2>

          {/* Flexbox keeps items centered regardless of count */}
          <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
            {["/portfolio1.jpeg", "/portfolio2.jpeg", "/portfolio3.jpeg", "/portfolio4.jpeg", "/portfolio5.jpeg", "/portfolio6.jpeg",
              "/portfolio7.jpeg", "/portfolio8.jpeg", "/portfolio9.jpeg", "/portfolio10.jpeg", "/portfolio.png"].map((src, i) => (
                <motion.img
                  key={i}
                  src={src}
                  alt={`gallery-${i}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="max-w-xs h-auto object-contain rounded-2xl shadow-md"
                  whileHover={{ scale: 1.05 }}
                />
              ))}
          </div>

          <p className="text-sm text-center text-gray-300 mt-3">
            Replace images in the public folder with your photos.
          </p>
        </section>


        {/* Contact */}
        <footer id="contact" className="bg-gray-900 text-white py-12 px-6 text-center">
          <h2 className="text-2xl font-bold mb-2">Contact Us</h2>
          <p className="mb-1">Ravilla Precision Tech, Hosur, Tamil Nadu, India</p>
          <p className="mb-3">Email: ravillaprecisiontech@gmail.com | Phone: +91-8073105217</p>
          <motion.a
            whileHover={{ scale: 1.1 }}
            href="mailto:ravillaprecisiontech@gmail.com"
            className="inline-block bg-red-600 hover:bg-red-700 px-6 py-2 rounded-2xl"
          >
            Send Email
          </motion.a>
        </footer>
      </div>
    </div>
  );
}

export default App;
