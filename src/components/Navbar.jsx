import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Helper function to handle mobile link click and close menu smoothly
  const handleMobileClick = () => {
    setOpen(false);
  };

  return (
    <nav className="bg-black text-white px-6 py-4 sticky top-0 z-50 border-b border-zinc-950">
      
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        
        {/* Logo */}
        <h1 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 cursor-pointer hover:opacity-80 transition-all"
        >
          N1NJA-404
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
          
          <li>
            <a href="#home" className="hover:text-green-400 transition-colors block">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-green-400 transition-colors block">
              About
            </a>
          </li>

          {/* YouTube */}
          <li>
            <a
              href="https://youtube.com/@404-s-b?si=KfXUmRks0Z0noDdX"
              target="_blank"
              rel="noreferrer"
              className="text-red-500 hover:text-red-400 transition block"
            >
              YouTube 🔴
            </a>
          </li>

          {/* Instagram */}
          <li>
            <a
              href="https://www.instagram.com/n1nja404.exe"
              target="_blank"
              rel="noreferrer"
              className="text-pink-500 hover:text-pink-400 transition block"
            >
              Instagram 🟣
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-green-400 transition-colors block">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl text-green-400 focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`grid transition-all duration-300 ease-out md:hidden ${
          open 
            ? "grid-rows-[1fr] opacity-100 mt-6 pt-4 border-t border-zinc-900" 
            : "grid-rows-[0fr] opacity-0 mt-0 pt-0 border-t-0 border-transparent overflow-hidden"
        }`}
      >
        <ul className="flex flex-col gap-5 text-center text-lg font-medium tracking-wide overflow-hidden">
          
          <li>
            <a href="#home" className="hover:text-green-400 block" onClick={handleMobileClick}>
              Home
            </a>
          </li>
          
          <li>
            <a href="#about" className="hover:text-green-400 block" onClick={handleMobileClick}>
              About
            </a>
          </li>

          <li>
            <a
              href="https://youtube.com/@404-s-b?si=KfXUmRks0Z0noDdX"
              target="_blank"
              rel="noreferrer"
              className="text-red-500 block hover:opacity-80"
              onClick={handleMobileClick}
            >
              YouTube 🔴
            </a>
          </li>

          <li>
            <a
              href="https://www.instagram.com/n1nja404.exe"
              target="_blank"
              rel="noreferrer"
              className="text-pink-500 block hover:opacity-80"
              onClick={handleMobileClick}
            >
              Instagram 🟣
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-green-400 block" onClick={handleMobileClick}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};