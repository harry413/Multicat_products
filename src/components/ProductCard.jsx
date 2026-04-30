
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductCard({ item }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="bg-white/10 rounded-2xl shadow-md overflow-hidden">
      <img src={item.image} alt={item.itemname} className="w-full h-48 object-cover hover:scale-110" />
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-200">{item.itemname}</h3>
        <p className="text-sm text-gray-300 mb-3">{item.category}</p>
        <Link
          to={`/product/${encodeURIComponent(item.itemname)}`}
          className="inline-block w-full text-center bg-gray-200/20 text-white py-2 rounded-xl"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}