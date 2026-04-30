import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import productData from "../data.json";
import { motion } from "framer-motion";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = [...new Set(productData.map((item) => item.category))];

  const filteredData = useMemo(() => {
    return selectedCategory === "All"
      ? productData
      : productData.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="relative min-h-screen bg-linear-to-b from-[#102d41] via-[#062d19] to-[#175475]">
      <motion.div
                animate={{
            y: ["0%", "100%", "0%"],
            x: ["0%", "100%", "0%"],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
          className="absolute h-24 w-24 rounded-full bg-gradient-to-br from-[#f12711] to-[#f5af19] top-10 left-30  blur-xl flex items-center justify-center overflow-hidden"
        />
       <motion.div
            whileHover={{scale:1.2}}
                  animate={{
              y: ["0%", "100%", "0%"],
              x: ["0%", "100%", "0%"],
              rotate: [0, 180],
            }}
            transition={{
              duration: 10,
              ease: "linear",
              repeat: Infinity,
            }}
            className="absolute h-38 w-38 rounded-full bg-gradient-to-br from-[#f12711] to-[#f5af19]  blur-xl  top-100 right-80 "
        />
      <Navbar
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <div className="min-h-screen flex flex-col gap-4 items-center justify-center text-center">
          <motion.h1 
             initial={{ scale:0.55, opacity:0}}
             animate={{ scale:1.2, opacity:0.5}}
             whileInView={{ scale:1, opacity:1}}
           transition={{ type: "spring", delay:0.1 }}
          className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-gray-100/50 via-gray-50/40 to-gray-50/50 bg-clip-text  text-transparent  text-shadow-lg/10 ">
              Discover Our Collection, <br/><span className="text-2xl md:text-5xl bg-gradient-to-b from-cyan-200 via-cyan-50 to-cyan-900  bg-clip-text text-transparent ">You Love</span> <br/> To be here 
          </motion.h1>
          <motion.p
            initial={{ scale:0.25, opacity:0}}
            animate={{ scale:1.2, opacity:0.2}}
            whileInView={{ scale:1, opacity:1}}
            transition={{ type: "spring", delay:1.2 }}
          className="text-gray-100/40 mt-4">Discover premium cars, bikes, phones, and laptops</motion.p>
      </div>
      
        <div className="flex items-center justify-between px-2 md:px-8 text-gray-400 font-bold md:mx-10 border-b border-gray-300/20 p-2">
              <span>Categories</span>
              <span className='bg-gray-500/30 rounded-full px-2 py-1 text-xsm md:text-sm'>{filteredData.length} items</span>
          </div>
    
      <div className="p-4 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredData.map((item, index) => (          
          <ProductCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
}