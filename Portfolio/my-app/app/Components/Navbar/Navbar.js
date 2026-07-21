'use client'
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from 'next/link'
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full border-b border-white/20 bg-black">
      <div
        id="nav-container"
        className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 py-5 sm:px-8 lg:px-10"
      >
        {/* Logo */}
        <Link
          href="/"
          id="logo"
          className="flex shrink-0 items-center whitespace-nowrap text-[1.35rem] font-bold sm:text-[1.5rem]"
        >
          <span className="text-white">Hamza</span>
          <span className="text-cyan-400">.net</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-8 whitespace-nowrap md:flex lg:gap-10">
          <li>
            <Link
              href="#about"
              className="text-white/60 transition hover:text-white"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              href="#tech-stack"
              className="text-white/60 transition hover:text-white"
            >
              Tech Stack
            </Link>
          </li>

          <li>
            <Link
              href="#projects"
              className="text-white/60 transition hover:text-white"
            >
              Projects
            </Link>
          </li>

          <li>
            <Link
              href="#hire-me"
              className="rounded-md border border-white px-7 py-2 text-white transition hover:bg-white hover:text-black"
            >
              Hire Me
            </Link>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "max-h-96 border-t border-white/10" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 bg-black py-6">
          <li>
            <Link
              href="#about"
              className="text-white hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
          </li>

          <li>
            <Link
              href="#tech-stack"
              className="text-white hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Tech Stack
            </Link>
          </li>

          <li>
            <Link
              href="#projects"
              className="text-white hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Projects
            </Link>
          </li>

          <li>
            <Link
              href="#hire-me"
              className="rounded-full border border-white px-5 py-2 text-white hover:bg-white hover:text-black"
              onClick={() => setIsOpen(false)}
            >
              Hire Me
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;