import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Search, User } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Collections", "Lookbook", "Culture", "About"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-urban-black/90 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-urban-accent rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
            <span className="font-display text-2xl tracking-wider text-urban-white">
              URBAN EMPIRE
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-heading font-medium tracking-wider text-urban-light hover:text-urban-accent transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-urban-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.toUpperCase()}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center gap-5">
            <button className="text-urban-light hover:text-urban-accent transition-colors">
              <Search size={18} />
            </button>
            <button className="text-urban-light hover:text-urban-accent transition-colors">
              <User size={18} />
            </button>
            <button className="relative text-urban-light hover:text-urban-accent transition-colors">
              <ShoppingBag size={18} />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-urban-accent text-urban-black text-[10px] font-bold rounded-full flex items-center justify-center">
                3
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-urban-white"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-urban-dark/95 backdrop-blur-xl border-t border-white/5 px-6 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="block text-lg font-heading tracking-wider text-urban-light hover:text-urban-accent transition-colors"
            >
              {link.toUpperCase()}
            </a>
          ))}
          <div className="flex items-center gap-6 pt-4 border-t border-white/10">
            <Search size={20} className="text-urban-light" />
            <User size={20} className="text-urban-light" />
            <ShoppingBag size={20} className="text-urban-light" />
          </div>
        </div>
      </div>
    </nav>
  );
}
