"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useOnClickOutside } from "usehooks-ts";

export default function NavBar() {
  const menuRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  // ✅ Close menu only when it's open and click is outside
  useOnClickOutside(menuRef, () => {
    if (isOpen) setIsOpen(false);
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 p-3 transition-colors duration-300 ${
        scrolled ? "bg-gray-300 text-black" : "bg-black text-white"
      }`}
    >
      {/* Desktop Nav */}
      <nav className="hidden md:flex justify-center gap-x-8">
        <Link href="#about-me">About Suraj</Link>
        <Link href="#education">Education</Link>
        <Link href="#experience">Experience</Link>
        <Link href="#skills">Skills</Link>
        <Link href="#projects">Projects</Link>
      </nav>

      {/* Mobile Nav Button */}
      <div className="md:hidden flex justify-end">
        <button
          onClick={toggleMenu}
          className={`p-2 focus:outline-none border rounded-md ${
            scrolled ? "border-black" : "border-white"
          }`}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div ref={menuRef} className="md:hidden mt-2 bg-white text-black rounded-md shadow-md">
          <Link
            href="#about-me"
            className="block px-4 py-2 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            About Suraj
          </Link>
          <Link
            href="#education"
            className="block px-4 py-2 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            Education
          </Link>
          <Link
            href="#experience"
            className="block px-4 py-2 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            Experience
          </Link>
          <Link
            href="#skills"
            className="block px-4 py-2 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            Skills
          </Link>
          <Link
            href="#projects"
            className="block px-4 py-2 hover:bg-gray-100"
            onClick={toggleMenu}
          >
            Projects
          </Link>
        </div>
      )}
    </div>
  );
}
