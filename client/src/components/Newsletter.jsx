import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";

function Newsletter() {
  const handleForm = (event) => {
    event.preventDefault();
  };

  const featuresRef = useRef(null);
  const newsletterRef = useRef(null);
  const isFeaturesInView = useInView(featuresRef, {
    once: true,
    margin: "0px 0px -100px 0px",
  });
  const isNewsletterInView = useInView(newsletterRef, {
    once: true,
    margin: "0px 0px -100px 0px",
  });

  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Stagger child animations
      },
    },
  };

  // Animation variants for individual sections
  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="py-10">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
        
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      {/* Features */}
      <motion.div
        ref={featuresRef}
        className="max-w-5xl py-16 md:w-full mx-2 md:mx-auto flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#301469] to-black rounded-2xl p-10 text-white"
        initial="hidden"
        animate={isFeaturesInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.p
          className="px-6 py-2 rounded-full text-sm border border-[#54487B] bg-gradient-to-r from-[#A992F2] to-[#DFAB9B] bg-clip-text text-transparent"
          variants={sectionVariants}
        >
          vibrant shopping
        </motion.p>
        <motion.h1
          className="text-xl sm:text-3xl md:text-5xl md:leading-[60px] font-medium max-w-2xl mt-5"
          variants={sectionVariants}
        >
          10,000+ fashion lovers <br />
          <span className="bg-gradient-to-r from-[#A992F2] to-[#DFAB9B] bg-clip-text text-transparent">
            best-selling clothing collections today
          </span>
        </motion.h1>
        <motion.p
          className="text-white text-sm mt-2 mb-12"
          variants={sectionVariants}
        >
          Unlock all our free resources instantly.
        </motion.p>
        <motion.div variants={sectionVariants}>
          <Link
            to={"/collection"}
            className="px-12 py-2.5  rounded-full text-sm border border-[#54487B] bg-gradient-to-r from-[#A992F2] to-[#DFAB9B] bg-clip-text text-transparent"
          >
            Get Started
          </Link>
        </motion.div>
      </motion.div>

      {/* Newsletter */}
      <motion.div
        ref={newsletterRef}
        className="flex py-20 flex-col items-center justify-center text-center space-y-2"
        initial="hidden"
        animate={isNewsletterInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.h1
          className="md:text-4xl text-2xl font-semibold text-gray-400"
          variants={sectionVariants}
        >
          Never Miss a Deal!
        </motion.h1>
        <motion.p
          className="md:text-lg text-gray-500/70 pb-8"
          variants={sectionVariants}
        >
          Subscribe to get the latest offers, new arrivals, and exclusive
          discounts
        </motion.p>
        <motion.form
          onSubmit={handleForm}
          className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12"
          variants={sectionVariants}
        >
          <input
            className="border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500"
            type="text"
            placeholder="Enter your email id"
            required
          />
          <button
            type="submit"
            className="md:px-12 px-8 h-full text-white bg-green-500 hover:bg-green-600 transition-all cursor-pointer rounded-md rounded-l-none"
          >
            Subscribe
          </button>
        </motion.form>
      </motion.div>
    </div>
  );
}

export default Newsletter;
