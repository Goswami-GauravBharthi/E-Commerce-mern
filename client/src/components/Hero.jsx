// import React from "react";
// import { assets } from "../assets/frontend_assets/assets";

// function Hero() {
//   return (
//     <div className="flex mt-5 flex-col sm:flex-row border border-gray-400">
//       {/* Hero left side */}
//       <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
//         <div className="text-[#414141]">
//           <div className="flex items-center gap-2 ">
//             <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
//             <p className="font-medium text-sm md:text-base">OUR BEST SELLER</p>
//           </div>
//           <h1 className="text-3xl sm:py-3 lg:text-5xl leading-relaxed prata-regular">
//             Latest Arrivals
//           </h1>
//           <div className="flex items-center gap-2 ">
//             <p className="font-semibold text-sm md:text-base  ">SHOP NOW</p>
//             <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
//           </div>
//         </div>
//       </div>

//       {/* Hero Right Side */}
//       <img src={assets.hero_img} alt="" className="w-full sm:w-1/2" />
//     </div>
//   );
// }

// export default Hero;
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const Hero = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Trigger animation on page refresh/load
  useEffect(() => {
    setIsRefreshing(true);
    const timer = setTimeout(() => setIsRefreshing(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Animation variants for container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 },
    },
    exit: { opacity: 0, transition: { duration: 0.4 } },
  };

  // Animation for child elements (text parts)
  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Animation for image
  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
    exit: { opacity: 0, transition: { duration: 0.4 } },
  };

  return (
    <AnimatePresence>
      <motion.div
        key={isRefreshing ? "refreshing" : "loaded"}
        variants={containerVariants}
        initial="hidden"
        animate="visible"

        className="relative flex flex-col md:flex-row items-center justify-between bg-transparent min-h-[500px] px-4 md:px-8 lg:px-16 overflow-hidden mt-5 md:mt-10"
      >
        {/* Background Image with Parallax-like Effect */}
        <motion.div
          variants={imageVariants}
          className="absolute inset-0 "
          whileHover={{ scale: 1.05 }} // Subtle zoom on hover for interactivity
          transition={{ duration: 0.5 }}
        >
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80"
            alt="Modern Clothing Collection"
            className="w-full h-full object-cover "
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />{" "}
          {/* Subtle gradient overlay */}
        </motion.div>

        {/* Text Overlay */}
        <div className="relative  w-full md:w-1/2 text-center md:text-left py-16 md:py-0">
          <motion.div
            variants={childVariants}
            className="flex items-center justify-center md:justify-start gap-3 mb-4"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "2rem" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-[2px] bg-white"
            />
            <motion.p
              variants={childVariants}
              className="font-medium text-sm uppercase tracking-widest text-[#b49f94]"
            >
              Our Best Sellers
            </motion.p>
          </motion.div>
          <motion.h1
            variants={childVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Discover Latest
            <br />
            Arrivals
          </motion.h1>
          <motion.div
            variants={childVariants}
            className="flex items-center justify-center md:justify-start gap-3"
          >
            <motion.a
              href="/collection"
              variants={childVariants}
              whileHover={{
                scale: 1.05,
                backgroundColor: "#ffffff",
                color: "#000000",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full transition-colors"
            >
              Shop Now
            </motion.a>
          </motion.div>
        </div>

        {/* Unique Element: Subtle Floating Tagline on Right (for larger screens) */}
        <motion.div
          variants={childVariants}
          className="hidden md:block relative w-1/2 text-right pr-8"
        >
          <p className="text-xl text-white/80 italic">
            Elevate Your Style with Timeless Pieces
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Hero;