import React, { useContext, useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion"; // Import useInView
import { ShopContext, useShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

function LatestCollection() {
  const [latestProducts, setLatestProducts] = useState();
  const { products } = useShopContext(); // Your custom context
  const ref = useRef(null); // Reference to the main div
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" }); // Trigger when div is in view

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products]);

  // Animation variants for the container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Stagger animation for child elements
      },
    },
  };

  // Animation variants for individual product items
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  };

  // Animation variants for the title and description
  const textVariants = {
    hidden: { opacity: 0, y: -20 },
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
    <motion.div
      ref={ref} // Attach ref to the main div
      className="my-10 relative"
      initial="hidden"
      animate={isInView ? "visible" : "hidden"} // Trigger animation when in view
      variants={containerVariants}
    >
      <motion.div className="text-center py-8 text-3xl" variants={textVariants}>
        <Title text1={"LATEST"} text2={"COLLECTION"} />
        <motion.p
          className="w-3/4 m-auto text-xs sm:text-sm md:text-lg text-gray-500"
          variants={textVariants}
        >
          Discover our latest collection featuring trendy designs, premium
          fabrics, and styles for every occasion.
        </motion.p>
      </motion.div>

    
      {/* Rendering product */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6"
        variants={containerVariants}
      >
        <AnimatePresence>
          {latestProducts?.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"} // Trigger item animation when in view
              exit="hidden" // Smooth exit animation if items change
              layout // Smooth layout transitions
            >
              <ProductItems
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default LatestCollection;
