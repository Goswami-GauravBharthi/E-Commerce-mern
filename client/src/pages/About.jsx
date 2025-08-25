import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { assets } from "../assets/frontend_assets/assets";
import Title from "../components/Title";
import { GiClothes, GiFrozenBody } from "react-icons/gi";
import { RiColorFilterAiFill } from "react-icons/ri";

function About() {
  const handleForm = (event) => {
    event.preventDefault();
  };

  // Refs for each section
  const aboutRef = useRef(null);
  const highlightsRef = useRef(null);
  const whyChooseUsRef = useRef(null);
  const newsletterRef = useRef(null);

  // In-view hooks for each section
  const isAboutInView = useInView(aboutRef, {
    once: true,
    margin: "0px 0px -100px 0px",
  });
  const isHighlightsInView = useInView(highlightsRef, {
    once: true,
    margin: "0px 0px -100px 0px",
  });
  const isWhyChooseUsInView = useInView(whyChooseUsRef, {
    once: true,
    margin: "0px 0px -100px 0px",
  });
  const isNewsletterInView = useInView(newsletterRef, {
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
    <div className="my-10">
      {/* About Section */}
      <motion.div
        ref={aboutRef}
        className="text-2xl text-center"
        initial="hidden"
        animate={isAboutInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <Title text1={"ABOUT"} text2={"OUR BRAND"} />
        </motion.div>
        <motion.p
          className="text-sm sm:text-base text-slate-300 text-center mt-2 max-w-md mx-auto"
          variants={itemVariants}
        >
          Crafted apparel for everyday style—quality fabrics, clean fits, and
          timeless looks.
        </motion.p>
      </motion.div>

      {/* Highlights Section */}
      <motion.div
        ref={highlightsRef}
        className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-0 py-10"
        initial="hidden"
        animate={isHighlightsInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.img
          className="max-w-sm w-full rounded-xl h-auto"
          src={assets.about_img}
          alt=""
          variants={itemVariants}
        />
        <motion.div variants={containerVariants}>
          <motion.h1
            className="text-3xl capitalize font-semibold"
            variants={itemVariants}
          >
            Our latest highlights
          </motion.h1>
          <motion.p
            className="text-sm md:text-base text-gray-400 mt-2"
            variants={itemVariants}
          >
            Discover premium essentials built to last—comfortable, versatile,
            and ready to elevate your wardrobe.
          </motion.p>

          <motion.div
            className="flex flex-col gap-2 mt-6"
            variants={containerVariants}
          >
            <motion.div
              className="flex items-center gap-4 p-2 bg-green-900/40 backdrop-blur-4xl rounded-xl hover:scale-105 select-none transition-all"
              variants={itemVariants}
            >
              <GiClothes className="text-4xl text-yellow-300 text-center" />
              <div>
                <h3 className="text-base font-medium text-slate-300">
                  Premium comfort
                </h3>
                <p className="text-sm text-slate-500">
                  Soft-touch fabrics with breathable wear for all-day ease.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-4 p-2 bg-green-900/40 backdrop-blur-4xl rounded-xl hover:scale-105 select-none transition-all"
              variants={itemVariants}
            >
              <RiColorFilterAiFill className="text-4xl text-pink-400 text-center" />
              <div>
                <h3 className="text-base font-medium text-slate-300">
                  Designed for style
                </h3>
                <p className="text-sm text-slate-500">
                  Clean silhouettes, rich colors, and details that stand out.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-4 p-2 bg-green-900/40 backdrop-blur-4xl rounded-xl hover:scale-105 select-none transition-all"
              variants={itemVariants}
            >
              <GiFrozenBody className="text-4xl text-purple-400 text-center" />
              <div>
                <h3 className="text-base font-medium text-slate-300">
                  Easy to mix & match
                </h3>
                <p className="text-sm text-slate-500">
                  Pair effortlessly—from casual days to nights out, one closet,
                  many looks.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Why Choose Us Section */}
      <motion.div
        ref={whyChooseUsRef}
        className="text-2xl py-4 text-center"
        initial="hidden"
        animate={isWhyChooseUsInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div variants={itemVariants}>
          <Title text1={"WHY"} text2={"CHOOSE US"} />
        </motion.div>
      </motion.div>

      <motion.div
        className="flex flex-col md:flex-row text-sm md:text-base mb-20"
        variants={containerVariants}
        initial="hidden"
        animate={isWhyChooseUsInView ? "visible" : "hidden"}
      >
        <motion.div
          className="border px-8 md:px-10 py-8 sm:py-15 flex flex-col gap-5"
          variants={itemVariants}
        >
          <b>Quality Assurance</b>
          <p>
            We meticulously select and vet each product to ensure it meets our
            stringent quality standards.
          </p>
        </motion.div>
        <motion.div
          className="border px-8 md:px-10 py-8 sm:py-15 flex flex-col gap-5"
          variants={itemVariants}
        >
          <b>Convenience:</b>
          <p>
            With our user-friendly interface and hassle-free ordering process,
            shopping has never been easier.
          </p>
        </motion.div>
        <motion.div
          className="border px-8 md:px-10 py-8 sm:py-15 flex flex-col gap-5"
          variants={itemVariants}
        >
          <b>Exceptional Customer Service:</b>
          <p>
            Our team of dedicated professionals is here to assist you the way,
            ensuring your satisfaction is our top priority.
          </p>
        </motion.div>
      </motion.div>

      {/* Newsletter Section */}
      <motion.div
        ref={newsletterRef}
        className="flex flex-col items-center justify-center text-center space-y-2"
        initial="hidden"
        animate={isNewsletterInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.h1
          className="md:text-4xl text-2xl font-semibold"
          variants={itemVariants}
        >
          Never Miss a Deal!
        </motion.h1>
        <motion.p
          className="md:text-lg text-gray-500/70 pb-8"
          variants={itemVariants}
        >
          Subscribe to get the latest offers, new arrivals, and exclusive
          discounts
        </motion.p>
        <motion.form
          onSubmit={handleForm}
          className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12"
          variants={itemVariants}
        >
          <input
            className="border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500"
            type="text"
            placeholder="Enter your email id"
            required
          />
          <button
            type="submit"
            className="md:px-12 px-8 h-full text-white bg-green-600 hover:bg-green-900 transition-all cursor-pointer rounded-md rounded-l-none"
          >
            Subscribe
          </button>
        </motion.form>
      </motion.div>
    </div>
  );
}

export default About;
