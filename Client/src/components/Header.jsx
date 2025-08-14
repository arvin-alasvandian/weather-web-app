import { useState } from "react";
import { Menu, X } from "lucide-react";
import Clock from "./clock"

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="w-full bg-blue-600 text-white py-4 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold">UK Weather App</h1>
          <p className="text-sm opacity-90 hidden sm:block">Check the current weather in your city</p>
        </div>
        

          <Clock />
        <nav className="hidden sm:flex gap-2">
          <button className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-blue-100 transition">
            Home
          </button>
          <button className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-blue-100 transition">
            About
          </button>
          <button className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-blue-100 transition">
            Contact
          </button>
        </nav>

        <button
          className="sm:hidden flex items-center justify-center text-white"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="sm:hidden px-4 mt-2 space-y-2">
          <button className="block w-full bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-blue-100 transition">
            Home
          </button>
          <button className="block w-full bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-blue-100 transition">
            About
          </button>
          <button className="block w-full bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-blue-100 transition">
            Contact
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;