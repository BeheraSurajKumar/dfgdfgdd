"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

export default function NavBar() {
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Close menu if clicked outside both button and menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        isOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 p-3 transition-colors duration-300 ${
        scrolled ? "bg-gray-300 text-black" : "bg-black text-white"
      }`}
    >
      {/* Desktop Navigation */}
      <nav className="hidden md:flex relative z-50 flex-row justify-center gap-x-8">
        <Link href="#about-me">About Suraj</Link>
        <Link href="#education">Education</Link>
        <Link href="#experience">Experience</Link>
        <Link href="#skills">Skills</Link>
        <Link href="#projects">Projects</Link>
      </nav>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center justify-end">
        <button
          ref={buttonRef}
          onClick={() => setIsOpen(!isOpen)}
          className={`p-2 focus:outline-none border rounded-md ${
            scrolled ? "border-black" : "border-white"
          }`}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div
          ref={menuRef}
          className="md:hidden bg-black text-white mt-2 rounded-md shadow-lg"
        >
          <div className="py-2">
            <Link href="#about-me" className="block py-2 px-4" onClick={() => setIsOpen(false)}>
              About me
            </Link>
            <Link href="#education" className="block py-2 px-4" onClick={() => setIsOpen(false)}>
              Education
            </Link>
            <Link href="#experience" className="block py-2 px-4" onClick={() => setIsOpen(false)}>
              Experience
            </Link>
            <Link href="#skills" className="block py-2 px-4" onClick={() => setIsOpen(false)}>
              Skills
            </Link>
            <Link href="#projects" className="block py-2 px-4" onClick={() => setIsOpen(false)}>
              Projects
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
