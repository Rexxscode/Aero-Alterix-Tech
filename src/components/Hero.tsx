import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "../assets/AAA.png";

export default function Hero() {
  return (
    <section
      className="
        w-full min-h-screen flex items-center
        px-6 md:px-10 lg:px-20
        bg-gray-50 dark:bg-gray-900
        transition-colors duration-300
      "
    >
      <div
        className="
          grid grid-cols-1 md:grid-cols-2 
          gap-4 md:gap-10 items-center
          w-full
        "
      >
        {/* ========= MOBILE LOGO AT TOP ========= */}
        <motion.div
          className="flex justify-center md:hidden mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.img
            src={Logo}
            alt="Aero Alterix Logo"
            className="w-64 sm:w-72 drop-shadow-xl"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* ========= LEFT TEXT AREA ========= */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            className="
              text-4xl md:text-5xl lg:text-6xl font-bold mb-6
              text-gray-900 dark:text-gray-100
            "
          >
            Aero Alterix Technology
          </h1>

          <p
            className="
              text-lg md:text-xl mb-8 leading-relaxed
              text-gray-600 dark:text-gray-300
            "
          >
           Aero Alterix delivers smart systems and modern automation to boost performance with precision, speed, and efficiency.
          </p>

          <div className="flex gap-4">
            <Link
              to="/services"
              className="
                px-6 py-3 rounded-lg font-medium
                bg-blue-600 text-white
                hover:bg-blue-700
                transition
              "
            >
              Aero Alterix Services
            </Link>

            <Link
              to="/contact"
              className="
                px-6 py-3 rounded-lg font-medium
                border border-gray-300 dark:border-gray-600
                text-gray-800 dark:text-gray-200
                hover:bg-gray-100 dark:hover:bg-gray-800
                transition
              "
            >
              Free Consultant
            </Link>
          </div>
        </motion.div>

        {/* ========= DESKTOP FLOATING LOGO ========= */}
        <motion.div
          className="hidden md:flex justify-center md:justify-end"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.img
            src={Logo}
            alt="Aero Alterix Logo"
            className="w-80 lg:w-[480px] drop-shadow-xl"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
