import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { assets } from "../assets/frontend_assets/assets";
import Title from "../components/Title";

function Contact() {
  // Refs for each section
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  // In-view hooks for each section
  const isTitleInView = useInView(titleRef, {
    once: true,
    margin: "0px 0px -100px 0px",
  });
  const isContentInView = useInView(contentRef, {
    once: true,
    margin: "0px 0px -100px 0px",
  });

  // Animation variants for containers
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Stagger child animations
      },
    },
  };

  // Animation variants for individual elements
  const itemVariants = {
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
    <div className="text-gray-300 min-h-screen py-16 px-6 lg:px-20">
      {/* Title Section */}
      <motion.div
        ref={titleRef}
        className="text-2xl text-center"
        initial="hidden"
        animate={isTitleInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <Title text1={"CONTACT"} text2={"US"} />
        </motion.div>
      </motion.div>

      {/* Content Section */}
      <motion.div
        ref={contentRef}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mt-10 items-center"
        initial="hidden"
        animate={isContentInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        {/* Contact Info */}
        <motion.div className="space-y-8" variants={containerVariants}>
          <motion.div
            className="space-y-6 text-gray-400"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-lg font-semibold text-white">🏬 Our Store</h2>
              <p>Waghawadi Road, Bhavnagar</p>
              <p>Gujarat, India</p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <h2 className="text-lg font-semibold text-white">📞 Tel</h2>
              <p>91+ 9876543210</p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <h2 className="text-lg font-semibold text-white">📧 Email</h2>
              <p>contact@geloura.com</p>
            </motion.div>
          </motion.div>

          {/* Careers Section */}
          <motion.div
            className="pt-6 border-t border-gray-700"
            variants={itemVariants}
          >
            <h2 className="text-lg font-semibold text-white">
              💼 Careers at Forever
            </h2>
            <p className="text-gray-400">
              Learn more about our teams and job openings.
            </p>
            <motion.button
              className="mt-3 px-5 py-2 bg-white text-black font-semibold rounded-lg shadow hover:bg-gray-200 transition"
              variants={itemVariants}
            >
              Explore Jobs
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Brand Image */}
        <motion.div className="relative" variants={itemVariants}>
          <motion.img
            src={assets.contact_img}
            alt="Forever Store"
            className="w-full h-full object-cover rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
            variants={itemVariants}
          />
          <motion.div
            className="absolute bottom-6 left-6 bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold shadow"
            variants={itemVariants}
          >
            Forever — Crafted for Style
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Contact;
