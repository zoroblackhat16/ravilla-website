import React from "react";
import { motion } from "framer-motion";

const services = [
  { title: "High precision components", desc: "Tight tolerance CNC machining for automotive and aerospace." },
  { title: "High volume critical manufacturing", desc: "Mass production with focus on consistency and reliability." },
  { title: "Development works", desc: "Prototype development and R&D for new product innovations." }
];


const industries = [
  "Automotive Components",
  "Electric Vehicles & Green Mobility",
  "Electrical Connectors & Fittings",
  "Industrial Machinery",
];

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6\">
      <h3 className="text-xl font-semibold mb-2\">{title}</h3>
      <p className="text-gray-600\">{children}</p>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen font-sans\">
      {/* Hero */}
      <header className="bg-gradient-to-r from-gray-900 to-gray-700 text-white py-20 text-center\">
        <h1 className="text-4xl md:text-5xl font-bold mb-3\">Ravilla Precision Tech</h1>
        <p className="text-lg md:text-xl mb-6\">Precision Manufacturing. Trusted Performance.</p>
        <a href="#contact\" className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-2xl\">
          Request a Quote
        </a>
      </header>

      {/* About */}
      <section className="py-12 px-6 md:px-12 max-w-6xl mx-auto\">
        <h2 className="text-3xl font-bold mb-4\">About Us</h2>
        <p className="text-gray-700\">
          Ravilla Precision Tech specializes in precision CNC machining and component manufacturing for
          automotive and industrial applications. Together with Surya Autotech, we deliver high-quality,
          scalable manufacturing with strong quality controls.
        </p>
      </section>

      {/* Services */}
      <section className="bg-gray-100 py-12 px-6\">
        <h2 className="text-3xl font-bold mb-6 text-center\">Our Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto\">
          {
            services.map((s, i) => (
              <Card key={i} title={s.title}>
                {s.desc}
              </Card>
            ))

          }
        </div >
      </section >

      {/* Industries */}
      < section className="py-12 px-6 max-w-6xl mx-auto\">
        < h2 className="text-3xl font-bold mb-6 text-center\">Industries We Serve</h2>
        < div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6\">
          {
            industries.map((ind, idx) => (
              <motion.div key={idx} whileHover={{ scale: 1.03 }} className="bg-gray-200 rounded-2xl p-6 text-center shadow-sm\">
                < h3 className="font-semibold\">{ind}</h3>
              </motion.div >
            ))
          }
        </div >
      </section >

      {/* Gallery */}
      <section className="bg-gray-100 py-12 px-6">
        <h2 className="text-3xl font-bold mb-6 text-center">Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {["/gallery1.jpg", "/gallery2.jpg", "/gallery3.jpg", "/gallery4.jpg", "/gallery5.jpg", "/gallery6.jpg"].map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt={`gallery-${i}`}
              className="w-full h-60 object-cover rounded-2xl shadow-md"
              whileHover={{ scale: 1.03 }}
            />
          ))}
        </div>
        <p className="text-sm text-center text-gray-500 mt-3">
          Replace images in the public folder with your photos.
        </p>
      </section>
      {/* Contact */}
      < footer id="contact\" className="bg-gray-900 text-white py-12 px-6 text-center\">
        < h2 className="text-2xl font-bold mb-2\">Contact Us</h2>
        < p className="mb-1\">Ravilla Precision Tech, Hosur, Tamil Nadu, India</p>
        < p className="mb-3\">Email: ravillaprecisiontech@gmail.com | Phone: +91-8073105217</p>
        < a href="mailto:info@ravillaprecision.com\" className="inline-block bg-red-600 hover:bg-red-700 px-6 py-2 rounded-2xl\">Send Email</a>
      </footer >
    </div >
  );
}

export default App;
