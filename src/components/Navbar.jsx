import { useState } from "react";
import { Link } from "react-router";
import { IoMenu } from "react-icons/io5";

export default function Navbar({ categories, selectedCategory, setSelectedCategory }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg ">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to='/' className="text-xl md:text-2xl font-bold text-gray-300 cuesor-pointer">MultiCat</Link>

        <button
          className="md:hidden text-gray-300 text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <IoMenu/>
        </button>

        <div className="hidden md:flex gap-3 flex-wrap">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full cursor-pointer hover:text-gray-100 font-bold ${selectedCategory === cat ? " text-gray-300" : " text-gray-400"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2 bg-black/20 backdrop-blur-lg">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setMenuOpen(false);
              }}
              className="px-4 py-2  text-gray-300"
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
